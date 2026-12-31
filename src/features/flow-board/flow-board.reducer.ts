import { omit, read } from "@asd14/m/object"

import type {
  CellPosition,
  FlowBoardCamera,
  FlowBoardEdge,
  FlowBoardNode,
  VariableKind,
  PortSide,
} from "./types.js"
import {
  HOME_CAMERA,
  toSteppedCamera,
  ZOOM_STEP,
  zoomTo,
} from "./utils/camera.js"
import { moveBy } from "./utils/cells.js"
import { isSameEdge } from "./utils/connection.js"
import {
  applyDraft,
  isDraftCorrect,
  listRemovedEdges,
} from "./utils/node-draft.js"
import type { NodeDraft, VariableDraft } from "./utils/node-draft.js"

/** What takes the arrow keys and Delete */
type FlowBoardSelection =
  { type: "node"; nodeId: string } | { type: "edge"; edge: FlowBoardEdge }

/** A tab of the drawer: the node's own form, its inputs or its outputs */
type FlowBoardTab = VariableKind | "details"

/** The drawer that edits a node */
type FlowBoardDrawer = {
  isOpen: boolean
  /** The node it shows. It stays after a close, while the drawer slides out */
  nodeId: string | undefined
  tab: FlowBoardTab
  /** The input or the output that shows its fields */
  variableName: string | undefined
}

/**
 * What a board shows. It is plain data, so an app can save it as JSON. A drag is not
 * in it: the board reports one `moveNode` when the drag ends
 */
type FlowBoardState = {
  nodes: readonly FlowBoardNode[]
  edges: readonly FlowBoardEdge[]
  /** Which part of the board shows, and how large */
  camera: FlowBoardCamera
  selection: FlowBoardSelection | undefined
  /**
   * Whether the board mutes what is unrelated to the selection. The nodes before the
   * selected one and the nodes after it keep their colors
   */
  isSelectionIsolated: boolean
  /**
   * Whether the board picks the side of each port by where its other nodes are. A side
   * the user picked stays
   */
  hasAutoSides: boolean
  drawer: FlowBoardDrawer
  /** The edits of each node that are not saved, by the node's `id` */
  drafts: Readonly<Record<string, NodeDraft>>
}

/** Each way the state of a board changes: a click, a key, a drag or an app's action */
type FlowBoardAction =
  /** Adds a node, unless the board has its `id` */
  | { type: "addNode"; node: FlowBoardNode }
  /** Moves a node by a number of cells */
  | { type: "moveNode"; nodeId: string; delta: CellPosition }
  /** Also removes its edges and its edits */
  | { type: "removeNode"; nodeId: string }
  /**
   * Adds an edge. The board adds one only when it fits. It draws an edge of the app
   * that does not fit as a broken one
   */
  | { type: "addEdge"; edge: FlowBoardEdge }
  | { type: "removeEdge"; edge: FlowBoardEdge }
  /** Picks the side of the node that edges leave or enter. `undefined` lets the board pick */
  | {
      type: "setEdgeSide"
      edges: readonly FlowBoardEdge[]
      end: "from" | "to"
      side: PortSide | undefined
    }
  | { type: "setAutoSides"; hasAutoSides: boolean }
  /** An open drawer shows the node too */
  | { type: "selectNode"; nodeId: string }
  | { type: "selectEdge"; edge: FlowBoardEdge }
  | { type: "clearSelection" }
  | { type: "setSelectionIsolated"; isIsolated: boolean }
  /** Also selects the node. Without `tab`, it shows the node's own form */
  | {
      type: "openDrawer"
      nodeId: string
      tab?: FlowBoardTab
      variableName?: string
    }
  | { type: "closeDrawer" }
  /** Edits the fields of `data` it names. The node gets them on `saveDraft` */
  | { type: "editData"; nodeId: string; data: object }
  /** Edits an input or an output, or adds a new one */
  | {
      type: "editVariable"
      nodeId: string
      kind: VariableKind
      name: string
      variable: VariableDraft
    }
  | { type: "removeVariable"; nodeId: string; kind: VariableKind; name: string }
  /**
   * Gives the node its edits, and removes the edges of a removed variable. A schema
   * with a mistake stops it
   */
  | { type: "saveDraft"; nodeId: string }
  | { type: "discardDraft"; nodeId: string }
  /** Moves the part that shows by a number of cells */
  | { type: "moveCamera"; delta: CellPosition }
  /**
   * Zooms by steps of 25%, in with a positive number. The cell `at` stays where it is
   * on the screen, eg. the one under the pointer
   */
  | { type: "zoomCamera"; steps: number; at: CellPosition }
  /** Shows another part, rounded to a whole cell and a step of the zoom */
  | { type: "setCamera"; camera: FlowBoardCamera }

const CLOSED_DRAWER: FlowBoardDrawer = {
  isOpen: false,
  nodeId: undefined,
  tab: "details",
  variableName: undefined,
}

/** The state an app starts a board with. `toFlowBoardState` fills in the rest */
type FlowBoardStatePatch = Partial<FlowBoardState> &
  Pick<FlowBoardState, "edges" | "nodes">

/**
 * Build the state a board starts with: the first cell in its top left corner at 100%,
 * no selection, nothing muted, no automatic sides, no edits and the drawer closed, then
 * `patch` laid over them, eg. a saved state.
 *
 * @example
 * toFlowBoardState({ nodes: [], edges: [] }).isSelectionIsolated
 * // => false
 */
const toFlowBoardState = (patch: FlowBoardStatePatch): FlowBoardState => ({
  camera: HOME_CAMERA,
  selection: undefined,
  isSelectionIsolated: false,
  hasAutoSides: false,
  drawer: CLOSED_DRAWER,
  drafts: {},
  ...patch,
})

const isNodeSelected = (
  selection: FlowBoardSelection | undefined,
  nodeId: string
): boolean => selection?.type === "node" && selection.nodeId === nodeId

const selectNode = (state: FlowBoardState, nodeId: string): FlowBoardState => {
  const { drawer, selection } = state
  const isFollowing = drawer.isOpen && drawer.nodeId !== nodeId
  // A focus and a click both select. The same state skips the second render
  if (isNodeSelected(selection, nodeId) && !isFollowing) return state

  return {
    ...state,
    selection: { type: "node", nodeId },
    drawer: isFollowing
      ? { ...drawer, nodeId, variableName: undefined }
      : drawer,
  }
}

const removeNode = (state: FlowBoardState, nodeId: string): FlowBoardState => {
  const { nodes, edges, selection, drawer, drafts } = state
  const isRemoved = ({ from, to }: FlowBoardEdge) =>
    from === nodeId || to === nodeId
  const isSelectionRemoved =
    isNodeSelected(selection, nodeId) ||
    (selection?.type === "edge" && isRemoved(selection.edge))

  return {
    ...state,
    nodes: nodes.filter(({ id }) => id !== nodeId),
    edges: edges.filter(edge => !isRemoved(edge)),
    selection: isSelectionRemoved ? undefined : selection,
    drawer: drawer.nodeId === nodeId ? CLOSED_DRAWER : drawer,
    drafts: omit([nodeId], drafts),
  }
}

const removeVariable = (
  state: FlowBoardState,
  { nodeId, kind, name }: { nodeId: string; kind: VariableKind; name: string }
): FlowBoardState => {
  const draft = read(nodeId, state.drafts) ?? {}
  const node = state.nodes.find(({ id }) => id === nodeId)
  const isSaved = read(name, node?.variables?.[kind] ?? {}) !== undefined
  // A variable the node never had leaves nothing to save
  const variableDrafts = isSaved
    ? { ...draft[kind], [name]: "removed" as const }
    : omit([name], draft[kind] ?? {})
  const nextDraft =
    Object.keys(variableDrafts).length === 0
      ? omit([kind], draft)
      : { ...draft, [kind]: variableDrafts }

  return {
    ...state,
    drafts:
      Object.keys(nextDraft).length === 0
        ? omit([nodeId], state.drafts)
        : { ...state.drafts, [nodeId]: nextDraft },
  }
}

const saveDraft = (state: FlowBoardState, nodeId: string): FlowBoardState => {
  const { nodes, edges, selection, drafts } = state
  const draft = read(nodeId, drafts)
  if (draft === undefined || !isDraftCorrect(draft)) return state

  const removedEdges = listRemovedEdges(draft, { nodeId, edges })
  const isSelectionRemoved =
    selection?.type === "edge" &&
    removedEdges.some(edge => isSameEdge(edge, selection.edge))

  return {
    ...state,
    nodes: nodes.map(node =>
      node.id === nodeId ? applyDraft(node, draft) : node
    ),
    edges: edges.filter(edge => !removedEdges.includes(edge)),
    selection: isSelectionRemoved ? undefined : selection,
    drafts: omit([nodeId], drafts),
  }
}

/**
 * Apply one action to the state of a board, and return the new state. The app and the
 * board both change the state with it.
 *
 * @example
 * const [state, dispatch] = useReducer(
 *   reduceFlowBoard,
 *   { nodes: NODES, edges: EDGES },
 *   toFlowBoardState
 * )
 *
 * dispatch({ type: "removeNode", nodeId: "quotes" })
 * // => removes the node "quotes" and its edges
 *
 * @see {@link FlowBoardProvider} which takes the state and reports the actions
 */
const reduceFlowBoard = (
  state: FlowBoardState,
  action: FlowBoardAction
): FlowBoardState => {
  switch (action.type) {
    case "addNode": {
      const { node } = action
      return state.nodes.some(({ id }) => id === node.id)
        ? state
        : { ...state, nodes: [...state.nodes, node] }
    }
    case "moveNode": {
      const { nodeId, delta } = action
      return {
        ...state,
        nodes: state.nodes.map(node =>
          node.id === nodeId
            ? { ...node, position: moveBy(node.position, delta) }
            : node
        ),
      }
    }
    case "removeNode": {
      return removeNode(state, action.nodeId)
    }
    case "addEdge": {
      const { edge } = action
      return state.edges.some(item => isSameEdge(item, edge))
        ? state
        : { ...state, edges: [...state.edges, edge] }
    }
    case "removeEdge": {
      const { edge } = action
      const { edges, selection } = state
      return {
        ...state,
        edges: edges.filter(item => !isSameEdge(item, edge)),
        selection:
          selection?.type === "edge" && isSameEdge(selection.edge, edge)
            ? undefined
            : selection,
      }
    }
    case "setEdgeSide": {
      const { edges, end, side } = action
      const { selection } = state
      const key = end === "from" ? "fromSide" : "toSide"
      const toMoved = (edge: FlowBoardEdge): FlowBoardEdge =>
        edges.some(item => isSameEdge(item, edge))
          ? { ...edge, [key]: side }
          : edge

      return {
        ...state,
        edges: state.edges.map(edge => toMoved(edge)),
        selection:
          selection?.type === "edge"
            ? { ...selection, edge: toMoved(selection.edge) }
            : selection,
      }
    }
    case "setAutoSides": {
      return { ...state, hasAutoSides: action.hasAutoSides }
    }
    case "selectNode": {
      return selectNode(state, action.nodeId)
    }
    case "selectEdge": {
      const { edge } = action
      const { selection } = state
      return selection?.type === "edge" && isSameEdge(selection.edge, edge)
        ? state
        : { ...state, selection: { type: "edge", edge } }
    }
    case "clearSelection": {
      return state.selection === undefined
        ? state
        : { ...state, selection: undefined }
    }
    case "setSelectionIsolated": {
      return { ...state, isSelectionIsolated: action.isIsolated }
    }
    case "openDrawer": {
      const { nodeId, tab = "details", variableName } = action
      return {
        ...state,
        selection: { type: "node", nodeId },
        drawer: { isOpen: true, nodeId, tab, variableName },
      }
    }
    case "closeDrawer": {
      return { ...state, drawer: { ...state.drawer, isOpen: false } }
    }
    case "editData": {
      const { nodeId, data } = action
      const draft = read(nodeId, state.drafts)
      return {
        ...state,
        drafts: {
          ...state.drafts,
          [nodeId]: { ...draft, data: { ...draft?.data, ...data } },
        },
      }
    }
    case "editVariable": {
      const { nodeId, kind, name, variable } = action
      const draft = read(nodeId, state.drafts)
      return {
        ...state,
        drafts: {
          ...state.drafts,
          [nodeId]: {
            ...draft,
            [kind]: { ...draft?.[kind], [name]: variable },
          },
        },
      }
    }
    case "removeVariable": {
      return removeVariable(state, action)
    }
    case "saveDraft": {
      return saveDraft(state, action.nodeId)
    }
    case "discardDraft": {
      return { ...state, drafts: omit([action.nodeId], state.drafts) }
    }
    case "moveCamera": {
      const { camera } = state
      return {
        ...state,
        camera: { ...camera, ...moveBy(camera, action.delta) },
      }
    }
    case "zoomCamera": {
      const { steps, at } = action
      const zoom = state.camera.zoom + steps * ZOOM_STEP
      return { ...state, camera: zoomTo(state.camera, { zoom, at }) }
    }
    case "setCamera": {
      return { ...state, camera: toSteppedCamera(action.camera) }
    }
  }
}

export { reduceFlowBoard, toFlowBoardState }
export type {
  FlowBoardAction,
  FlowBoardDrawer,
  FlowBoardSelection,
  FlowBoardState,
  FlowBoardStatePatch,
  FlowBoardTab,
}
