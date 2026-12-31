import { read } from "@asd14/m/object"
/* eslint-disable react/forbid-dom-props -- The place of the note is known only at
   render */

import { useCallback, useContext, useMemo, useRef, useState } from "react"
import type { FC, KeyboardEvent, MouseEvent, ReactNode } from "react"

import css from "./flow-board.module.css"
import { useDeepMemo } from "../../../../hooks/deep-memo/deep-memo.js"
import { cn } from "../../../../utils/cn.js"
import type { CssVariableStyle } from "../../../../utils/css-variable-style.js"
import {
  BoardPartsContext,
  PortConnectorContext,
  PortSidesContext,
  RegisteredPartsContext,
  getContextValue,
} from "../../context.js"
import type { PortConnector } from "../../context.js"
import { useFlowBoardCamera } from "../../hooks/flow-board-camera.js"
import { useFlowBoard } from "../../hooks/flow-board.js"
import { useZoomReset } from "../../hooks/zoom-reset.js"
import type {
  BoardPort,
  CellPosition,
  FlowBoardEdge,
  FlowBoardNode,
  NodeInputs,
  PortSide,
  RoutedEnd,
} from "../../types.js"
import { DRAWER_COLUMNS, toCellAreasById } from "../../utils/camera.js"
import { CELL, moveBy } from "../../utils/cells.js"
import {
  findEdgeMismatch,
  findEdgePorts,
  findRefusal,
  formatEdge,
  isSameEdge,
  toEdge,
} from "../../utils/connection.js"
import {
  findEdgeSides,
  findSidePicks,
  toPortSides,
} from "../../utils/edge-sides.js"
import { toInputsByNode } from "../../utils/node-inputs.js"
import { formatEdgePortKeys, formatKindKey } from "../../utils/port-key.js"
import { findStepRoute, formatRoute } from "../../utils/step-path.js"
import { BoardNode } from "../board-node/board-node.js"
import { BoardViewport } from "../board-viewport/board-viewport.js"
import { FlowEdges } from "../flow-edges/flow-edges.js"
import type { EdgeLine } from "../flow-edges/flow-edges.js"
import { NodeDrawer } from "../node-drawer/node-drawer.js"

const ARROW_DELTAS: Readonly<Record<string, CellPosition>> = {
  ArrowUp: { x: 0, y: -1 },
  ArrowRight: { x: 1, y: 0 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
}

/** The cells an arrow key pans by, about the same distance both ways */
const PAN_STEP = { x: 4, y: 2 } as const

const NO_INPUTS: NodeInputs = {}

/** What the user is in the middle of. The state gets one action when it ends */
type Gesture =
  | { type: "move"; nodeId: string; delta: CellPosition }
  | {
      type: "connect"
      /** The port the user picked first, or drags from */
      picked: BoardPort
      /** The port under the pointer, or in focus */
      over?: BoardPort
      /** The cell of the pointer. A connection made with the keyboard has none */
      pointer?: CellPosition
    }

const isSamePort = (left: BoardPort, right: BoardPort): boolean =>
  left.nodeId === right.nodeId &&
  left.kind === right.kind &&
  left.name === right.name

type FlowBoardProps = {
  /** What floats over the board, eg. a `FlowBoardToolbar` */
  "children"?: ReactNode
  /**
   * Names the board for screen readers
   *
   * @default "Flow board"
   */
  "aria-label"?: string
  /** Classes on the root element, eg. for another height than 24 rows */
  "className"?: string
}

/**
 * A board of nodes on the cell grid, joined by edges from an output to an input. It
 * draws the state of the `FlowBoardProvider` around it, and reports what the user
 * does to it.
 *
 * - Drag a node to move it, or the empty board to pan. The wheel pans too, and so do
 *   the arrow keys while the board has the focus
 * - Ctrl and the wheel, or a pinch on a trackpad, zooms at the pointer. The keys `+`
 *   and `-` zoom at the middle, and `0` shows every node. Ctrl+0 zooms back to 100%
 * - Drag from an output to an input to connect them, or click one, then the
 *   other. The edge follows the pointer, and each input that takes it turns green. A
 *   refused edge says why
 * - Click a node or an edge to select it. Delete removes it, the arrow keys move
 *   a node by one cell, and Esc lets go
 * - Double-click a node to edit it, or press Enter. A drawer shows its details, its
 *   inputs and its outputs, and follows the node you select
 * - Hover an input or an output to see its type, and what an output last gave.
 *   Double-click it, or press F2, to edit its JSON Schema and to test it on an example
 *
 * An edge takes the shortest steps, and can pass under a node. Pass `routeEdges` to the
 * provider to route the edges around the nodes, eg. the one of `useEdgeRouter`.
 *
 * With `hasAutoSides` in its state, each port sits on the side of the node its other
 * node is at. It is on the left for two nodes that share a column.
 *
 * The board refuses an output whose schema does not fit the input, an edge that closes
 * a cycle, and a second edge into an input, unless the input has `hasMany` and the edge
 * comes from another node.
 *
 * A schema that no longer fits breaks its edge: the edge turns red and dashed,
 * and says why on hover.
 *
 * The drawer compiles each schema it shows to a function, so the page's Content Security
 * Policy needs `unsafe-eval`. Give the board only a state and `runs` you trust, because it
 * does not check them.
 *
 * @throws {Error} Outside a `FlowBoardProvider`
 *
 * @example
 * <FlowBoardProvider state={state} onAction={dispatch} nodeTypes={NODE_TYPES}>
 *   <FlowBoard aria-label="Tokyo fix" />
 * </FlowBoardProvider>
 *
 * @see {@link FlowBoardProvider} for the state and the node types
 * @see {@link FlowBoardToolbar} for the zoom, with its buttons
 * @see {@link useEdgeRouter} for edges that go around the nodes
 * @see {@link FlowNode} for the frame of a node
 */
const FlowBoard: FC<FlowBoardProps> = ({
  children,
  "aria-label": ariaLabel = "Flow board",
  className,
}) => {
  const { state, dispatch, mutedNodeIds, mutedEdges } = useFlowBoard()
  const { nodeTypes, nodeForms, runs, onNodeRun, routeEdges, canConnect } =
    getContextValue(useContext(BoardPartsContext), {
      name: "FlowBoard",
      parent: "FlowBoardProvider",
    })
  const { nodes, edges, selection, hasAutoSides, drawer, drafts } = state
  const { ports, sizes, hues, variableKinds } = getContextValue(
    useContext(RegisteredPartsContext),
    { name: "FlowBoard", parent: "FlowBoardProvider" }
  )
  const [{ zoom }, { zoomBy, fitToScreen }] = useFlowBoardCamera()
  const [gesture, setGesture] = useState<Gesture>()
  const [root, setRoot] = useState<HTMLDivElement | null>(null)
  const [hoveredEdge, setHoveredEdge] = useState<FlowBoardEdge>()
  useZoomReset(root)
  const boardRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLDivElement>(null)
  const selectedNodeId =
    selection?.type === "node" ? selection.nodeId : undefined

  /* === SELECT, MOVE, DELETE === */

  const selectNode = useCallback(
    (nodeId: string) => {
      dispatch({ type: "selectNode", nodeId })
    },
    [dispatch]
  )

  const selectEdge = useCallback(
    (edge: FlowBoardEdge) => {
      dispatch({ type: "selectEdge", edge })
    },
    [dispatch]
  )

  const openNode = useCallback(
    (nodeId: string) => {
      dispatch({ type: "openDrawer", nodeId })
    },
    [dispatch]
  )

  const nodeIdsWithPorts = useMemo(
    () => new Set(Object.values(ports).map(({ nodeId }) => nodeId)),
    [ports]
  )
  /** Whether the drawer has something to edit in a node */
  const isEditable = ({ id, type }: FlowBoardNode): boolean =>
    read(type, nodeForms) !== undefined ||
    nodeIdsWithPorts.has(id) ||
    read(formatKindKey(id, "inputs"), variableKinds) === true ||
    read(formatKindKey(id, "outputs"), variableKinds) === true

  const moveNode = useCallback(
    (nodeId: string, delta: CellPosition) => {
      setGesture(undefined)
      if (delta.x !== 0 || delta.y !== 0) {
        dispatch({ type: "moveNode", nodeId, delta })
      }
    },
    [dispatch]
  )

  // A drag reports pixels, and most moves stay in the same cell. The same state
  // skips the render
  const dragNode = useCallback((nodeId: string, delta: CellPosition) => {
    setGesture(current =>
      current?.type === "move" &&
      current.delta.x === delta.x &&
      current.delta.y === delta.y
        ? current
        : { type: "move", nodeId, delta }
    )
  }, [])

  const removeSelected = () => {
    if (selection?.type === "node") {
      dispatch({ type: "removeNode", nodeId: selection.nodeId })
    } else if (selection?.type === "edge") {
      dispatch({ type: "removeEdge", edge: selection.edge })
    }
    // The focused element leaves, so the board takes the keys back
    boardRef.current?.focus()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const { target, key } = event
    if (!(target instanceof Element)) return

    const isOnItem = target.matches(
      "[data-mtnt-flow-node], [data-mtnt-flow-edge]"
    )
    const isOnBoard =
      target === event.currentTarget || target.matches("[data-mtnt-flow-port]")
    // Any other key belongs to a field inside a node
    if (!isOnItem && !isOnBoard) return

    const delta = read(key, ARROW_DELTAS)

    if (key === "Escape") {
      if (gesture === undefined) dispatch({ type: "clearSelection" })
      setGesture(undefined)
      // A node with the focus is a selected one, so the focus leaves it too
      if (isOnItem) event.currentTarget.focus()
    } else if (
      key === "Enter" &&
      selectedNodeId !== undefined &&
      target.matches("[data-mtnt-flow-node]")
    ) {
      event.preventDefault()
      const node = nodes.find(({ id }) => id === selectedNodeId)
      if (node !== undefined && isEditable(node)) openNode(selectedNodeId)
    } else if (isOnItem && (key === "Delete" || key === "Backspace")) {
      event.preventDefault()
      removeSelected()
    } else if (
      isOnItem &&
      delta !== undefined &&
      selectedNodeId !== undefined
    ) {
      // Else the arrow keys also scroll the page
      event.preventDefault()
      moveNode(selectedNodeId, delta)
    } else if (target === event.currentTarget && delta !== undefined) {
      event.preventDefault()
      dispatch({
        type: "moveCamera",
        delta: { x: delta.x * PAN_STEP.x, y: delta.y * PAN_STEP.y },
      })
    } else if (event.ctrlKey || event.metaKey || event.altKey) {
      // The zoom of the browser, eg. Ctrl and +
      return
    } else if (key === "+" || key === "=") {
      zoomBy(1)
    } else if (key === "-") {
      zoomBy(-1)
    } else if (key === "0") {
      fitToScreen()
    }
  }

  const handleClick = ({ target }: MouseEvent) => {
    const isOnPart =
      target instanceof Element &&
      target.closest("[data-mtnt-flow-node], [data-mtnt-flow-edge]") !== null

    if (!isOnPart) {
      dispatch({ type: "clearSelection" })
      setGesture(undefined)
    }
  }

  /* === CONNECT === */

  const connect = useCallback(
    (picked: BoardPort, over: BoardPort) => {
      const edge = toEdge(picked, over)

      if (
        edge === undefined ||
        findRefusal(picked, over, edges) !== undefined
      ) {
        // The gesture stays, so the user reads why, and picks another port
        setGesture({ type: "connect", picked, over })
      } else {
        dispatch({ type: "addEdge", edge })
        setGesture(undefined)
      }
    },
    [edges, dispatch]
  )

  const connecting = gesture?.type === "connect" ? gesture : undefined
  const refusal =
    connecting?.over === undefined
      ? undefined
      : findRefusal(connecting.picked, connecting.over, edges)

  const connector = useMemo<PortConnector>(() => {
    // The port that started a drag captures the pointer, so the browser reports
    // no other port under it
    const findPortAt = ({
      x,
      y,
    }: {
      x: number
      y: number
    }): BoardPort | undefined => {
      const key = document
        .elementFromPoint(x, y)
        ?.closest("[data-mtnt-flow-port]")
        ?.getAttribute("data-mtnt-flow-port")

      return key == null ? undefined : read(key, ports)
    }

    return {
      canConnect,
      moveEdges: port => {
        const picks = findSidePicks(port, {
          edges,
          selectedEdge: selection?.type === "edge" ? selection.edge : undefined,
          ports,
          areas: toCellAreasById(nodes, sizes),
          hasAutoSides,
        })

        for (const pick of picks) dispatch({ type: "setEdgeSide", ...pick })
      },
      picked: connecting?.picked,
      // An output can feed many edges, so the input alone shows the problem
      findProblem: ({ nodeId, kind, name }) => {
        if (kind === "outputs") return undefined

        for (const edge of edges) {
          if (edge.to !== nodeId || edge.input !== name) continue

          const problem = findEdgeMismatch(edge, { ports, edges })
          if (problem !== undefined) return problem
        }

        return undefined
      },
      findRefusal: port =>
        connecting === undefined
          ? undefined
          : findRefusal(connecting.picked, port, edges),
      pick: port => {
        if (connecting === undefined) {
          setGesture({ type: "connect", picked: port })
        } else if (isSamePort(connecting.picked, port)) {
          setGesture(undefined)
        } else {
          connect(connecting.picked, port)
        }
      },
      setOver: port => {
        setGesture(current =>
          current?.type === "connect"
            ? {
                type: "connect",
                picked: current.picked,
                ...(port === undefined || isSamePort(current.picked, port)
                  ? {}
                  : { over: port }),
              }
            : current
        )
      },
      startDrag: port => {
        setGesture({ type: "connect", picked: port })
      },
      track: ({ x, y }) => {
        const canvas = canvasRef.current?.getBoundingClientRect()
        if (canvas === undefined) return

        const pointer = {
          x: Math.floor((x - canvas.left) / (CELL.width * zoom)),
          y: Math.floor((y - canvas.top) / (CELL.height * zoom)),
        }
        const over = findPortAt({ x, y })

        // Most moves stay in the same cell. The same state skips the render
        setGesture(current => {
          if (current?.type !== "connect") return current

          const next =
            over === undefined || isSamePort(current.picked, over)
              ? undefined
              : over

          return current.pointer?.x === pointer.x &&
            current.pointer.y === pointer.y &&
            current.over === next
            ? current
            : {
                type: "connect",
                picked: current.picked,
                pointer,
                ...(next === undefined ? {} : { over: next }),
              }
        })
      },
      endDrag: (port, point) => {
        // A quick release comes before the render of the last move, so the gesture
        // may not have the port under the pointer yet
        const over = findPortAt(point)

        if (over === undefined || isSamePort(port, over)) {
          setGesture(undefined)
        } else {
          connect(port, over)
        }
      },
      editSchema: ({ nodeId, kind, name }) => {
        setGesture(undefined)
        dispatch({
          type: "openDrawer",
          nodeId,
          tab: kind,
          variableName: name,
        })
      },
    }
  }, [
    canConnect,
    connecting,
    nodes,
    edges,
    selection,
    hasAutoSides,
    ports,
    sizes,
    zoom,
    connect,
    dispatch,
  ])

  /* === WHAT THE BOARD DRAWS === */

  // Not the whole gesture, because the pointer of a new edge does not move a node
  const move = gesture?.type === "move" ? gesture : undefined
  const placedNodes = useMemo(
    () =>
      move === undefined
        ? nodes
        : nodes.map(node =>
            node.id === move.nodeId
              ? { ...node, position: moveBy(node.position, move.delta) }
              : node
          ),
    [nodes, move]
  )

  const areas = useMemo(
    () => toCellAreasById(placedNodes, sizes),
    [placedNodes, sizes]
  )
  const edgeSides = useMemo(
    () => findEdgeSides(edges, { ports, areas, hasAutoSides }),
    [edges, ports, areas, hasAutoSides]
  )
  // A drag gives equal sides on most of its moves. The same ones skip a render of the
  // ports
  const portSides = useDeepMemo(
    () => toPortSides(edges, edgeSides),
    [edges, edgeSides]
  )

  const findPortEnd = useCallback(
    (
      port: BoardPort | undefined,
      side: PortSide | undefined = port?.portSide
    ): RoutedEnd | undefined => {
      const area = port === undefined ? undefined : read(port.nodeId, areas)
      if (port === undefined || side === undefined || area === undefined) {
        return undefined
      }

      return {
        x: side === "left" ? area.x : area.x + area.columns - 1,
        y: area.y + port.row,
        side,
      }
    },
    [areas]
  )

  // The first render has not measured the ports yet, so it draws no edge
  const placedEdges = useMemo(
    () =>
      edges.flatMap((edge, index) => {
        const { output, input } = findEdgePorts(edge, ports)
        const from = findPortEnd(output, edgeSides[index]?.from)
        const to = findPortEnd(input, edgeSides[index]?.to)

        return from === undefined || to === undefined
          ? []
          : [{ edge, from, to }]
      }),
    [edges, ports, edgeSides, findPortEnd]
  )

  const routes = useMemo(
    () =>
      routeEdges?.(
        placedEdges.map(({ from, to }) => ({ from, to })),
        {
          nodes: placedNodes.flatMap(({ id, type }) => {
            const area = read(id, areas)

            return area === undefined ? [] : [{ id, type, ...area }]
          }),
        }
      ),
    [routeEdges, placedEdges, placedNodes, areas]
  )

  // From above, the top input takes the lane next to the node, and from below
  // the bottom input does. So the edges into one node do not cross
  const findLane = (edge: FlowBoardEdge, isFromAbove: boolean): number => {
    const findRow = (item: FlowBoardEdge): number =>
      findEdgePorts(item, ports).input?.row ?? 0
    const row = findRow(edge)

    return edges
      .filter(({ to }) => to === edge.to)
      .map(findRow)
      .filter(other => (isFromAbove ? other < row : other > row)).length
  }

  const lines = placedEdges.map(({ edge, from, to }, index): EdgeLine => ({
    edge,
    key: Object.values(formatEdgePortKeys(edge)).join("/"),
    label: formatEdge(edge),
    path: formatRoute(
      routes?.[index] ??
        findStepRoute(from, to, { lane: findLane(edge, from.y < to.y) })
    ),
    isSelected: selection?.type === "edge" && isSameEdge(selection.edge, edge),
    isMuted: mutedEdges.has(edge),
    hue:
      selectedNodeId === edge.from || selectedNodeId === edge.to
        ? (read(selectedNodeId, hues) ?? "neutral")
        : undefined,
    problem: findEdgeMismatch(edge, { ports, edges }),
  }))

  // Over a port that takes the edge, it shows the sides the edge is going to have
  const pendingEdge =
    connecting?.over === undefined || refusal !== undefined
      ? undefined
      : toEdge(connecting.picked, connecting.over)
  const pendingSides =
    pendingEdge === undefined
      ? undefined
      : findEdgeSides([...edges, pendingEdge], {
          ports,
          areas,
          hasAutoSides,
        }).at(-1)
  const isFromOutput = connecting?.picked.kind === "outputs"
  const pendingStart = findPortEnd(
    connecting?.picked,
    isFromOutput ? pendingSides?.from : pendingSides?.to
  )
  const brokenLine = lines.find(
    ({ edge, isSelected, problem }) =>
      problem !== undefined && (edge === hoveredEdge || isSelected)
  )
  // Under the input, it tells why the board refuses an edge, or why one broke
  const note = refusal ?? brokenLine?.problem
  const notePort =
    refusal !== undefined
      ? findPortEnd(connecting?.over)
      : brokenLine === undefined
        ? undefined
        : placedEdges.find(({ edge }) => edge === brokenLine.edge)?.to
  // The edge comes to the pointer from the side of the port it starts at
  const pendingEnd: RoutedEnd | undefined =
    connecting?.pointer === undefined
      ? findPortEnd(
          connecting?.over,
          isFromOutput ? pendingSides?.to : pendingSides?.from
        )
      : {
          ...connecting.pointer,
          side: connecting.picked.portSide === "right" ? "left" : "right",
        }
  const pendingPath =
    pendingStart === undefined || pendingEnd === undefined
      ? undefined
      : isFromOutput
        ? formatRoute(findStepRoute(pendingStart, pendingEnd))
        : formatRoute(findStepRoute(pendingEnd, pendingStart))

  const inputsByNode = useMemo(() => toInputsByNode(edges, runs), [edges, runs])

  const noteStyle: CssVariableStyle = {
    "--mtnt-flow-note-x": notePort?.x ?? 0,
    "--mtnt-flow-note-y": notePort?.y ?? 0,
  }

  /* === EDIT === */

  const editedNode = nodes.find(node => node.id === drawer.nodeId)

  return (
    <div ref={setRoot} className={cn(css["base"], className)}>
      <BoardViewport
        ref={boardRef}
        canvasRef={canvasRef}
        label={ariaLabel}
        isConnecting={connecting !== undefined}
        onKeyDown={handleKeyDown}
        onClick={handleClick}
        // After a click on a port, the edge follows the pointer, as in a drag
        onPointerMove={
          connecting === undefined
            ? undefined
            : event => {
                connector.track({ x: event.clientX, y: event.clientY })
              }
        }>
        <FlowEdges
          lines={lines}
          pendingPath={pendingPath}
          isPendingRefused={refusal !== undefined}
          onSelect={selectEdge}
          onHover={setHoveredEdge}
        />
        <PortConnectorContext value={connector}>
          <PortSidesContext value={portSides}>
            {nodes.map((node, index) => {
              const Component = read(node.type, nodeTypes)
              if (Component === undefined) {
                throw new Error(
                  `FlowBoardProvider: nodeTypes has no "${node.type}", the type of node "${node.id}"`
                )
              }

              return (
                <BoardNode
                  key={node.id}
                  node={node}
                  Component={Component}
                  x={(placedNodes[index] ?? node).position.x}
                  y={(placedNodes[index] ?? node).position.y}
                  run={read(node.id, runs)}
                  inputs={read(node.id, inputsByNode) ?? NO_INPUTS}
                  isSelected={node.id === selectedNodeId}
                  isMuted={mutedNodeIds.has(node.id)}
                  onSelect={selectNode}
                  onMove={dragNode}
                  onMoveEnd={moveNode}
                  hasDraft={read(node.id, drafts) !== undefined}
                  onEdit={isEditable(node) ? openNode : undefined}
                  onRun={onNodeRun}
                />
              )
            })}
          </PortSidesContext>
        </PortConnectorContext>
        <div className={css["note"]} style={noteStyle} role="status">
          {note}
        </div>
      </BoardViewport>
      {children}
      {editedNode === undefined ? undefined : (
        <NodeDrawer
          node={editedNode}
          inputs={read(editedNode.id, inputsByNode) ?? NO_INPUTS}
          ports={ports}
          variableKinds={variableKinds}
          container={root}
          columns={DRAWER_COLUMNS}
        />
      )}
    </div>
  )
}

FlowBoard.displayName = "MTNTFlowBoard"

export { FlowBoard }
export type { FlowBoardProps }
