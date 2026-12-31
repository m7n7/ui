import type {
  CellArea,
  CellPosition,
  RoutedEdge,
  RoutedEnd,
  RouteEdgesFn,
} from "../types.js"

/* The kit describes the part of `libavoid-js` it calls, and does not import it: the
   library is LGPL-2.1, and an app that does not route its edges should not load it. The
   library has a type per enum, which a method accepts as a number and a property with a
   function does not */
type AvoidConnector = {
  hasValidRoute(): boolean
  displayRoute(): readonly CellPosition[]
}

type AvoidRouter = {
  setRoutingParameter(parameter: number, value: number): void
  setRoutingOption(option: number, value: boolean): void
  addShape(shape: CellPosition & { width: number; height: number }): unknown
  addConnector(
    from: CellPosition & { directions: number },
    to: CellPosition & { directions: number }
  ): AvoidConnector
  processTransaction(): boolean
  delete(): void
}

type AvoidModule = {
  Router: new (flags: number) => AvoidRouter
  ConnDirFlag: { ConnDirLeft: number; ConnDirRight: number }
  RouterFlag: { OrthogonalRouting: number }
  RoutingParameter: {
    shapeBufferDistance: number
    idealNudgingDistance: number
  }
  RoutingOption: {
    nudgeOrthogonalTouchingColinearSegments: number
    nudgeSharedPathsWithCommonEndPoint: number
    performUnifyingNudgingPreprocessingStep: number
  }
}

/** The columns an edge runs straight out of or into a port, where there is room */
const LEAD = 2

/** Check if a node has another one inside its frame, eg. the frame of a group */
const hasNodeInside = (node: CellArea, nodes: readonly CellArea[]): boolean =>
  nodes.some(
    ({ x, y, columns, rows }) =>
      x > node.x &&
      y > node.y &&
      x + columns < node.x + node.columns &&
      y + rows < node.y + node.rows
  )

/**
 * Route each edge around the nodes. It counts in cells: an edge keeps one cell from
 * each node, and one cell from an edge of another output where there is room.
 *
 * An edge has no route while a node covers one of its ports, or sits closer than
 * `lead` columns to it.
 */
const findRoutes = (
  {
    ConnDirFlag,
    Router,
    RouterFlag,
    RoutingOption,
    RoutingParameter,
  }: AvoidModule,
  {
    edges,
    nodes,
    lead,
  }: {
    edges: readonly RoutedEdge[]
    nodes: readonly CellArea[]
    lead: number
  }
): (readonly CellPosition[] | undefined)[] => {
  const router = new Router(RouterFlag.OrthogonalRouting)

  try {
    router.setRoutingParameter(RoutingParameter.shapeBufferDistance, 1)
    router.setRoutingParameter(RoutingParameter.idealNudgingDistance, 1)
    // Without it, edges of two outputs can share a line in a narrow space
    router.setRoutingOption(
      RoutingOption.nudgeOrthogonalTouchingColinearSegments,
      true
    )
    // The edges of one output share their line until they part
    router.setRoutingOption(
      RoutingOption.nudgeSharedPathsWithCommonEndPoint,
      false
    )
    // It takes up to 13 times longer, and the routes are no better. A drag routes the
    // edges again at each cell
    router.setRoutingOption(
      RoutingOption.performUnifyingNudgingPreprocessingStep,
      false
    )

    // The router keeps one cell from a shape, so a wider shape makes a longer lead
    const margin = lead - 1

    // The line of a frame runs through the middle of the node's outer cells, so the shape
    // is a cell smaller than the node
    for (const { x, y, columns, rows } of nodes) {
      router.addShape({
        x: x - margin,
        y,
        width: columns - 1 + 2 * margin,
        height: rows - 1,
      })
    }

    const toConnectorEnd = ({ x, y, side }: RoutedEnd) =>
      side === "left"
        ? { x: x - margin, y, directions: ConnDirFlag.ConnDirLeft }
        : { x: x + margin, y, directions: ConnDirFlag.ConnDirRight }

    const connectors = edges.map(({ from, to }) =>
      router.addConnector(toConnectorEnd(from), toConnectorEnd(to))
    )

    router.processTransaction()

    return edges.map(({ from, to }, index) => {
      const connector = connectors[index]

      return connector?.hasValidRoute() === true
        ? [
            from,
            ...connector
              .displayRoute()
              .map(({ x, y }) => ({ x: Math.round(x), y: Math.round(y) })),
            to,
          ]
        : undefined
    })
  } finally {
    // The memory of a WASM module is not garbage collected
    router.delete()
  }
}

/** Build the function that routes the edges of a board with a loaded `libavoid-js` */
const buildEdgeRouter =
  (avoid: AvoidModule): RouteEdgesFn =>
  (edges, board) => {
    // An edge crosses the frame of a group, to reach the nodes inside
    const nodes = board.nodes.filter(node => !hasNodeInside(node, board.nodes))
    const routes = findRoutes(avoid, { edges, nodes, lead: LEAD })
    if (!routes.includes(undefined)) return routes

    // Two nodes sit close to each other, so try again with the shortest lead
    const tightRoutes = findRoutes(avoid, { edges, nodes, lead: 1 })

    return routes.map((route, index) => route ?? tightRoutes[index])
  }

export { buildEdgeRouter }
export type { AvoidModule }
