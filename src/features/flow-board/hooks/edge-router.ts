import { useEffect, useState } from "react"

import type { RouteEdgesFn } from "../types.js"
import { buildEdgeRouter } from "../utils/edge-router.js"
import type { AvoidModule } from "../utils/edge-router.js"

/** The `AvoidLib` of `libavoid-js` */
type EdgeRouterLibrary = {
  /** The library once it has loaded */
  avoidLib: unknown
  load: () => Promise<void>
  getInstance: () => AvoidModule
}

/**
 * Load `libavoid-js`, and return the function that routes the edges around the nodes. It
 * is `undefined` until the WASM file of the library has loaded, and the board draws its
 * own paths until then.
 *
 * An edge keeps one cell from each node, and crosses only a node that has others inside
 * its frame, eg. a group. The kit does not contain the library: add `libavoid-js` to the
 * app, and check its license, LGPL-2.1. The board works with version 0.5.
 *
 * It routes every edge again at each cell of a drag, which takes about 0.3 seconds for 100
 * nodes with 200 edges, and 1.6 seconds for twice as many. Leave it out for a larger board.
 *
 * @example
 * import { AvoidLib } from "libavoid-js"
 *
 * const routeEdges = useEdgeRouter(AvoidLib)
 *
 * <FlowBoardProvider state={state} onAction={dispatch} nodeTypes={NODE_TYPES} routeEdges={routeEdges}>
 *   <FlowBoard aria-label="Tokyo fix" />
 * </FlowBoardProvider>
 *
 * @see {@link FlowBoardProvider} for `routeEdges`, which takes another router too
 */
const useEdgeRouter = (
  library: EdgeRouterLibrary
): RouteEdgesFn | undefined => {
  const [routeEdges, setRouteEdges] = useState<RouteEdgesFn>()

  useEffect(() => {
    const loadRouter = async () => {
      if (library.avoidLib === undefined) await library.load()
      const router = buildEdgeRouter(library.getInstance())
      // React calls a function it gets as a state, so the state sits in another one
      setRouteEdges(() => router)
    }

    void loadRouter()
  }, [library])

  return routeEdges
}

export { useEdgeRouter }
export type { EdgeRouterLibrary }
