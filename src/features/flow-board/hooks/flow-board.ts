import { useContext } from "react"

import { FlowBoardContext, getContextValue } from "../context.js"
import type { UseFlowBoardResult } from "../context.js"

/**
 * Read the state of the board, and change it. It works anywhere inside a
 * `FlowBoardProvider`: in a node, or next to the board, eg. in a toolbar.
 *
 * @throws {Error} Outside a `FlowBoardProvider`
 *
 * @example
 * const { state, dispatch } = useFlowBoard()
 *
 * <Checkbox
 *   isChecked={state.isSelectionIsolated}
 *   onChange={isIsolated => {
 *     dispatch({ type: "setSelectionIsolated", isIsolated })
 *   }}>
 *   Mute the unrelated nodes
 * </Checkbox>
 *
 * @see {@link reduceFlowBoard} for what each action does
 */
const useFlowBoard = (): UseFlowBoardResult =>
  getContextValue(useContext(FlowBoardContext), {
    name: "useFlowBoard",
    parent: "FlowBoardProvider",
  })

export { useFlowBoard }
