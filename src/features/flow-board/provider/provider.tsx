import { useMemo } from "react"
import type { FC, ReactNode } from "react"

import {
  BoardPartsContext,
  BoardRegistryContext,
  FlowBoardContext,
  RegisteredPartsContext,
} from "../context.js"
import type { FlowBoardAction, FlowBoardState } from "../flow-board.reducer.js"
import { useBoardRegistry } from "../hooks/board-registry.js"
import type {
  NodeComponent,
  NodeFormComponent,
  NodeRun,
  RouteEdgesFn,
} from "../types.js"
import { findMutedParts } from "../utils/muted.js"

type FlowBoardProviderProps = {
  /** What the board shows. The app keeps it, with `reduceFlowBoard` */
  state: FlowBoardState
  /**
   * Called with each change the user makes. Pass the `dispatch` of the reducer. A
   * drag calls it once, when it ends
   */
  onAction: (action: FlowBoardAction) => void
  /**
   * The component of each node `type`, eg. `{ data: DataNode }`. Create it
   * outside of the component that renders the provider
   */
  nodeTypes: Readonly<Record<string, NodeComponent>>
  /**
   * The form of each node `type` whose `data` the user can edit, eg.
   * `{ data: DataForm }`. It shows in the Details tab of the drawer
   */
  nodeForms?: Readonly<Record<string, NodeFormComponent>>
  /**
   * The last run of each node, by the node's `id`. The app sets it from its
   * backend. The board passes each output on to the `inputs` of the next node
   */
  runs?: Readonly<Record<string, NodeRun>>
  /**
   * Called with the `id` of the node whose Run button the user clicks. With it,
   * each `FlowNode` draws that button
   */
  onNodeRun?: (nodeId: string) => void
  /**
   * Finds the cells each edge turns at, eg. with a library that routes edges around
   * the nodes. The board calls it again when a node moves to another cell. Without it,
   * an edge takes the shortest steps, and can pass under a node
   */
  routeEdges?: RouteEdgesFn | undefined
  /**
   * Whether the user can draw an edge. When they cannot, eg. on a diagram, a click on a
   * port moves its edges to the other side of the node, or only the selected one. A
   * second click lets the board pick the side again
   *
   * @default true
   */
  canConnect?: boolean
  /** The `FlowBoard`, and what else reads the board, eg. a toolbar */
  children: ReactNode
}

const NO_FORMS: Readonly<Record<string, NodeFormComponent>> = {}
const NO_RUNS: Readonly<Record<string, NodeRun>> = {}

/**
 * Share the state of a board with the `FlowBoard` that draws it, its nodes, and
 * anything else inside, eg. a toolbar.
 *
 * The app keeps the state, and `reduceFlowBoard` makes every change, so the user, a
 * toolbar and the app's own code all change it in the same way. The board never runs
 * a node: the app's backend does, and sets `runs`.
 *
 * @example
 * const [state, dispatch] = useReducer(
 *   reduceFlowBoard,
 *   { nodes: NODES, edges: EDGES },
 *   toFlowBoardState
 * )
 *
 * <FlowBoardProvider state={state} onAction={dispatch} nodeTypes={NODE_TYPES}>
 *   <FlowBoard />
 * </FlowBoardProvider>
 *
 * @see {@link useFlowBoard} to read the state inside it
 * @see {@link FlowBoard} for the board itself
 */
const FlowBoardProvider: FC<FlowBoardProviderProps> = ({
  state,
  onAction,
  nodeTypes,
  nodeForms = NO_FORMS,
  runs = NO_RUNS,
  onNodeRun,
  routeEdges,
  canConnect = true,
  children,
}) => {
  const { nodes, edges, selection, isSelectionIsolated } = state
  const muted = useMemo(
    () => findMutedParts({ nodes, edges, selection, isSelectionIsolated }),
    [nodes, edges, selection, isSelectionIsolated]
  )
  const instance = useMemo(
    () => ({ state, dispatch: onAction, ...muted }),
    [state, onAction, muted]
  )
  const parts = useMemo(
    () => ({ nodeTypes, nodeForms, runs, onNodeRun, routeEdges, canConnect }),
    [nodeTypes, nodeForms, runs, onNodeRun, routeEdges, canConnect]
  )

  // Here, and not in the board, because the controls of its camera sit next to it
  const [registeredParts, registry] = useBoardRegistry()

  return (
    <FlowBoardContext value={instance}>
      <BoardPartsContext value={parts}>
        <BoardRegistryContext value={registry}>
          <RegisteredPartsContext value={registeredParts}>
            {children}
          </RegisteredPartsContext>
        </BoardRegistryContext>
      </BoardPartsContext>
    </FlowBoardContext>
  )
}

FlowBoardProvider.displayName = "MTNTFlowBoardProvider"

export { FlowBoardProvider }
export type { FlowBoardProviderProps }
