import { isDeepEqual } from "@asd14/m/any-value"
import { omit, read } from "@asd14/m/object"
import { useMemo, useReducer } from "react"

import type { BoardRegistry, RegisteredParts } from "../context.js"
import type { BoardPort, NodeHue, NodeSize } from "../types.js"
import { formatPortKey, formatKindKey } from "../utils/port-key.js"

type RegistryAction =
  | { type: "setPort"; port: BoardPort }
  | { type: "removePort"; key: string }
  | { type: "setNodeSize"; nodeId: string; size: NodeSize }
  | { type: "removeNodeSize"; nodeId: string }
  | { type: "setViewport"; viewport: NodeSize }
  | { type: "setToolbarRows"; rows: number }
  | { type: "setNodeHue"; nodeId: string; hue: NodeHue | undefined }
  | { type: "setHasVariables"; key: string; hasVariables: boolean }

// A port measures its place after every render, so an equal value must return
// the same state, or the board would render forever
const reduceRegistry = (
  state: RegisteredParts,
  action: RegistryAction
): RegisteredParts => {
  switch (action.type) {
    case "setPort": {
      const { port } = action
      const key = formatPortKey(port)

      return isDeepEqual(read(key, state.ports), port)
        ? state
        : { ...state, ports: { ...state.ports, [key]: port } }
    }
    case "removePort":
      return { ...state, ports: omit([action.key], state.ports) }
    case "setNodeSize": {
      const { nodeId, size } = action
      const current = read(nodeId, state.sizes)

      return current?.columns === size.columns && current.rows === size.rows
        ? state
        : { ...state, sizes: { ...state.sizes, [nodeId]: size } }
    }
    case "removeNodeSize":
      return { ...state, sizes: omit([action.nodeId], state.sizes) }
    case "setViewport":
      return { ...state, viewport: action.viewport }
    case "setToolbarRows":
      return { ...state, toolbarRows: action.rows }
    case "setNodeHue":
      return read(action.nodeId, state.hues) === action.hue
        ? state
        : { ...state, hues: { ...state.hues, [action.nodeId]: action.hue } }
    case "setHasVariables":
      return {
        ...state,
        variableKinds: {
          ...state.variableKinds,
          [action.key]: action.hasVariables,
        },
      }
  }
}

/**
 * Keep where each port is, how large each node and the board are, as the DOM measures
 * them, and the hue of each node. The board draws the edges from it, and the camera
 * fits the nodes to the screen with it.
 */
const useBoardRegistry = (): readonly [RegisteredParts, BoardRegistry] => {
  const [state, dispatch] = useReducer(reduceRegistry, {
    ports: {},
    sizes: {},
    viewport: { columns: 0, rows: 0 },
    toolbarRows: 0,
    hues: {},
    variableKinds: {},
  })
  const registry = useMemo<BoardRegistry>(
    () => ({
      setPort: port => {
        dispatch({ type: "setPort", port })
      },
      removePort: port => {
        dispatch({ type: "removePort", key: formatPortKey(port) })
      },
      setNodeSize: (nodeId, size) => {
        dispatch({ type: "setNodeSize", nodeId, size })
      },
      removeNodeSize: nodeId => {
        dispatch({ type: "removeNodeSize", nodeId })
      },
      setViewport: viewport => {
        dispatch({ type: "setViewport", viewport })
      },
      setToolbarRows: rows => {
        dispatch({ type: "setToolbarRows", rows })
      },
      setNodeHue: (nodeId, hue) => {
        dispatch({ type: "setNodeHue", nodeId, hue })
      },
      setHasVariables: (nodeId, kind, hasVariables) => {
        dispatch({
          type: "setHasVariables",
          key: formatKindKey(nodeId, kind),
          hasVariables,
        })
      },
    }),
    []
  )

  return [state, registry] as const
}

export { useBoardRegistry }
