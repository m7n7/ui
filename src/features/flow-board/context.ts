import { createContext } from "react"

import type { FlowBoardAction, FlowBoardState } from "./flow-board.reducer.js"
import type {
  BoardPort,
  NodeComponent,
  NodeFormComponent,
  NodeHue,
  NodeRun,
  VariableKind,
  NodeSize,
  NodeVariables,
  RouteEdgesFn,
} from "./types.js"
import type { PortSides } from "./utils/edge-sides.js"
import type { MutedParts } from "./utils/muted.js"

/** What `useFlowBoard` returns */
type UseFlowBoardResult = {
  state: FlowBoardState
  /** Changes the state, eg. `dispatch({ type: "removeNode", nodeId: "quotes" })` */
  dispatch: (action: FlowBoardAction) => void
  /** The nodes the board mutes. Read it to mute what the kit does not draw */
  mutedNodeIds: MutedParts["mutedNodeIds"]
  mutedEdges: MutedParts["mutedEdges"]
}

/** What the app gives a board, next to its state */
type BoardParts = {
  nodeTypes: Readonly<Record<string, NodeComponent>>
  nodeForms: Readonly<Record<string, NodeFormComponent>>
  runs: Readonly<Record<string, NodeRun>>
  onNodeRun: ((nodeId: string) => void) | undefined
  routeEdges: RouteEdgesFn | undefined
  canConnect: boolean
}

/** What names a port: its node, its kind and its name */
type PortEnd = Pick<BoardPort, "kind" | "name" | "nodeId">

/** What the parts of a node report to the board. Each function is stable */
type BoardRegistry = {
  setPort: (port: BoardPort) => void
  removePort: (port: PortEnd) => void
  setNodeSize: (nodeId: string, size: NodeSize) => void
  removeNodeSize: (nodeId: string) => void
  /** The board took another size, in cells at 100% */
  setViewport: (viewport: NodeSize) => void
  /** The rows at the bottom of the board that its toolbar covers, 0 without one */
  setToolbarRows: (rows: number) => void
  /** The edges of a selected node take its hue */
  setNodeHue: (nodeId: string, hue: NodeHue | undefined) => void
  /** Whether the user can add and remove the inputs, or the outputs, of a node */
  setHasVariables: (
    nodeId: string,
    kind: VariableKind,
    hasVariables: boolean
  ) => void
}

/** What the parts of a node, and the board, reported to the registry */
type RegisteredParts = {
  /** Each mounted port, by the key of `formatPortKey` */
  ports: Readonly<Record<string, BoardPort>>
  /** The size of each mounted node, by its id */
  sizes: Readonly<Record<string, NodeSize>>
  /** The size of the board on the screen, in cells at 100% */
  viewport: NodeSize
  /** The rows at the bottom of the board that its toolbar covers */
  toolbarRows: number
  /** The hue of each mounted node that has one, by its id */
  hues: Readonly<Record<string, NodeHue | undefined>>
  /** The inputs and the outputs the user can add and remove, by `formatKindKey` */
  variableKinds: Readonly<Record<string, boolean>>
}

/** What a port does to the edges of the board */
type PortConnector = {
  /** Whether a drag or a click starts an edge. Else a click moves the port's edges */
  canConnect: boolean
  /** Move the edges at the port to the other side of the node */
  moveEdges: (port: BoardPort) => void
  /** The port the user picked first, or drags from */
  picked: BoardPort | undefined
  /** Why the input does not take an edge that ends here */
  findProblem: (port: PortEnd) => string | undefined
  /** Why an edge between the picked port and this one is refused */
  findRefusal: (port: BoardPort) => string | undefined
  /** A click: pick the first port, or finish the edge */
  pick: (port: BoardPort) => void
  /** The focus entered or left a port */
  setOver: (port: BoardPort | undefined) => void
  startDrag: (port: BoardPort) => void
  /** The pointer moved to a point of the viewport, in pixels */
  track: (point: { x: number; y: number }) => void
  /** The drag from a port ended at a point of the viewport, in pixels */
  endDrag: (port: BoardPort, point: { x: number; y: number }) => void
  /** Opens the drawer on the port's schema */
  editSchema: (port: BoardPort) => void
}

/** The node a part is in */
type FlowNodeState = {
  id: string
  isSelected: boolean
  run: NodeRun | undefined
  /** The node's size. A part measures its place again when it changes */
  size: NodeSize
  /** Whether the node has edits the user has not saved */
  hasDraft: boolean
  /** The inputs and outputs the user added or changed */
  variables: NodeVariables | undefined
  /** Asks the app to run the node. Without it, the node does not draw a Run button */
  onRun: ((id: string) => void) | undefined
}

const FlowBoardContext = createContext<UseFlowBoardResult | undefined>(
  undefined
)
const BoardPartsContext = createContext<BoardParts | undefined>(undefined)
const BoardRegistryContext = createContext<BoardRegistry | undefined>(undefined)
const RegisteredPartsContext = createContext<RegisteredParts | undefined>(
  undefined
)
const PortConnectorContext = createContext<PortConnector | undefined>(undefined)
/** The sides of each port that has an edge. Apart from the connector, which a drag changes */
const PortSidesContext = createContext<PortSides>({})
const FlowNodeContext = createContext<FlowNodeState | undefined>(undefined)

/**
 * Get the value of a context of the board.
 *
 * @throws {Error} When the component is outside of `parent`
 */
const getContextValue = <T>(
  value: T | undefined,
  { name, parent }: { name: string; parent: string }
): T => {
  if (value === undefined) {
    throw new Error(`${name} must be inside a ${parent}`)
  }

  return value
}

export {
  BoardPartsContext,
  BoardRegistryContext,
  FlowBoardContext,
  FlowNodeContext,
  PortConnectorContext,
  PortSidesContext,
  RegisteredPartsContext,
  getContextValue,
}
export type {
  BoardParts,
  BoardRegistry,
  UseFlowBoardResult,
  FlowNodeState,
  PortConnector,
  PortEnd,
  RegisteredParts,
}
