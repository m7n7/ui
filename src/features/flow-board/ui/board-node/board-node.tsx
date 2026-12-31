/* eslint-disable jsx-a11y/no-noninteractive-tabindex,
   jsx-a11y/no-noninteractive-element-interactions,
   jsx-a11y/click-events-have-key-events, react/forbid-dom-props --
   A node takes the focus, so the arrow keys move it and Delete removes it. The
   board handles its keys, and the focus selects it. Its place on the board is known
   only at render */

import { memo, useContext, useLayoutEffect, useMemo, useRef } from "react"
import type { FC } from "react"

import css from "./board-node.module.css"
import { useDragGesture } from "../../../../hooks/drag-gesture/drag-gesture.js"
import type { DragDelta } from "../../../../hooks/drag-gesture/drag-gesture.js"
import { useElementCells } from "../../../../hooks/element-cells/element-cells.js"
import { useMergedRef } from "../../../../hooks/merged-ref/merged-ref.js"
import { toCellSize } from "../../../../utils/cell-size.js"
import { cn } from "../../../../utils/cn.js"
import type { CssVariableStyle } from "../../../../utils/css-variable-style.js"
import { toElementScale } from "../../../../utils/element-scale.js"
import {
  BoardRegistryContext,
  FlowNodeContext,
  getContextValue,
} from "../../context.js"
import type {
  CellPosition,
  FlowBoardNode,
  NodeComponent,
  NodeInputs,
  NodeRun,
} from "../../types.js"
import { toCells } from "../../utils/cells.js"

/** A press on one of these types, clicks or selects text. It never drags or edits */
const NO_DRAG =
  "a, button, input, label, pre, select, textarea, [role=slider], [contenteditable]"

type BoardNodeProps = {
  node: FlowBoardNode
  Component: NodeComponent
  /** The column, with the drag that runs */
  x: number
  /** The row, with the drag that runs */
  y: number
  run: NodeRun | undefined
  inputs: NodeInputs
  isSelected: boolean
  /** Whether the node is unrelated to the selection */
  isMuted: boolean
  onSelect: (id: string) => void
  /** A drag moved the node by a whole number of cells */
  onMove: (id: string, delta: CellPosition) => void
  onMoveEnd: (id: string, delta: CellPosition) => void
  hasDraft: boolean
  /** Left out for a node without anything to edit */
  onEdit: ((id: string) => void) | undefined
  onRun: ((id: string) => void) | undefined
}

/**
 * A node's place on the board: it renders the app's component there, drags it,
 * and tells the board its size.
 */
const BoardNode: FC<BoardNodeProps> = memo(
  ({
    node,
    Component,
    x,
    y,
    run,
    inputs,
    isSelected,
    isMuted,
    onSelect,
    onMove,
    onMoveEnd,
    hasDraft,
    onEdit,
    onRun,
  }) => {
    const { id, data, variables } = node
    const registry = getContextValue(useContext(BoardRegistryContext), {
      name: "BoardNode",
      parent: "FlowBoard",
    })

    const [{ columns, rows }, sizeRef] = useElementCells()
    useLayoutEffect(() => {
      registry.setNodeSize(id, { columns, rows })
    }, [registry, id, columns, rows])
    useLayoutEffect(
      () => () => {
        registry.removeNodeSize(id)
      },
      [registry, id]
    )

    const nodeRef = useRef<HTMLDivElement>(null)
    /** Convert a distance on the screen to cells, at the zoom of the board */
    const toBoardCells = ({ dx, dy }: DragDelta): CellPosition => {
      const { current: element } = nodeRef
      if (element === null) return { x: 0, y: 0 }

      const scale = toElementScale(element)

      return toCells({ x: dx / scale, y: dy / scale }, toCellSize(element))
    }

    const [isDragging, dragRef] = useDragGesture({
      shouldHandle: event =>
        event.target instanceof Element &&
        event.target.closest(NO_DRAG) === null,
      onMove: delta => {
        onMove(id, toBoardCells(delta))
      },
      onEnd: delta => {
        onMoveEnd(id, toBoardCells(delta))
      },
    })
    const ref = useMergedRef<HTMLDivElement>(nodeRef, sizeRef, dragRef)

    const nodeState = useMemo(
      () => ({
        id,
        isSelected,
        run,
        hasDraft,
        variables,
        onRun,
        size: { columns, rows },
      }),
      [id, isSelected, run, hasDraft, variables, onRun, columns, rows]
    )
    const style: CssVariableStyle = {
      "--mtnt-flow-node-x": x,
      "--mtnt-flow-node-y": y,
    }
    const select = () => {
      onSelect(id)
    }

    return (
      <div
        ref={ref}
        className={cn(
          css["base"],
          isSelected && css["is-selected"],
          isMuted && css["is-muted"],
          isDragging && css["is-dragging"]
        )}
        style={style}
        role="group"
        aria-label={`${node.type} ${id}`}
        aria-keyshortcuts="Enter"
        tabIndex={0}
        data-mtnt-flow-node={id}
        // A focus inside the node, eg. in a field, selects it too. The click
        // selects a node that kept the focus after Esc
        onFocus={select}
        onClick={select}
        onDoubleClick={({ target }) => {
          if (target instanceof Element && target.closest(NO_DRAG) === null) {
            onEdit?.(id)
          }
        }}>
        <FlowNodeContext value={nodeState}>
          {/* `nodeTypes` pairs a type with its component. TypeScript cannot
              follow the pair from the key */}
          <Component id={id} data={data as never} run={run} inputs={inputs} />
        </FlowNodeContext>
      </div>
    )
  }
)

BoardNode.displayName = "MTNTBoardNode"

export { BoardNode }
