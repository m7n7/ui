/* eslint-disable react/forbid-dom-props -- The width is a number of columns, known
   only at render */

import { useContext, useLayoutEffect } from "react"
import type { FC, ReactNode } from "react"

import css from "./flow-node.module.css"
import { Box } from "../../../../components/box/box.js"
import { cn } from "../../../../utils/cn.js"
import type { CssVariableStyle } from "../../../../utils/css-variable-style.js"
import {
  BoardRegistryContext,
  FlowNodeContext,
  getContextValue,
} from "../../context.js"
import type { NodeHue } from "../../types.js"
import hueCss from "../hue.module.css"
import { StatusLine } from "../status-line/status-line.js"

const PARENT = { name: "FlowNode", parent: "node of a FlowBoard" }

type FlowNodeProps = {
  /**
   * The name of the node. A verb for a node that does something, eg. `find gaps`,
   * and a noun for one that keeps something, eg. `quotes`
   */
  title: ReactNode
  /**
   * What type of node it is, in the tile before the title, eg.
   * `<DatabaseIcon aria-label="data" />`
   */
  icon?: ReactNode
  /**
   * The color of the node's type: of its tile, and of the whole node while it is
   * selected. Without it, the node is gray
   */
  hue?: NodeHue
  /**
   * What runs the node, at the start of its status line, eg.
   * `<><PostgresqlIcon /> postgres</>`
   */
  backend?: ReactNode
  /** What the backend is asked for, after it, eg. `noul` for Jev */
  mode?: ReactNode
  /**
   * The node's `Input`s and `Output`s, or its `Variables`, then a view of its data.
   * An input and an output share a row
   */
  children: ReactNode
  /**
   * The width of the node, in columns
   *
   * @default 36
   */
  columns?: number
  /**
   * Whether the node draws a Run button, when the board has `onNodeRun`. Leave
   * it out of a node that only shows its inputs, eg. a chart
   *
   * @default true
   */
  hasRunButton?: boolean
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
}

/**
 * The frame of a node on a `FlowBoard`: its type and name in a tab, its inputs and
 * outputs, a view of its data, and a status line.
 *
 * The status line tells what runs the node, then how its last run went: a check, and
 * the number of errors and of warnings. A hover shows the messages. It starts with a
 * Run button when the board has `onNodeRun`. An output that gave a list shows its
 * number of items before its name.
 *
 * A `*` after the title marks edits that are not saved.
 *
 * @throws {Error} Outside a node of a `FlowBoard`
 *
 * @example
 * <FlowNode
 *   icon={<DatabaseIcon aria-label="data" />}
 *   hue="blue"
 *   title="quotes"
 *   backend={<><PostgresqlIcon /> postgres</>}>
 *   <Output name="rows" schema={{ type: "array" }} />
 * </FlowNode>
 *
 * @see {@link Input} for an input that every node of a type has
 * @see {@link Output} for an output that every node of a type has
 * @see {@link Variables} for the inputs and outputs a user adds and removes
 */
const FlowNode: FC<FlowNodeProps> = ({
  title,
  icon,
  hue,
  backend,
  mode,
  children,
  columns = 36,
  hasRunButton = true,
  className,
}) => {
  const { id, isSelected, run, hasDraft, onRun } = getContextValue(
    useContext(FlowNodeContext),
    PARENT
  )
  const registry = getContextValue(useContext(BoardRegistryContext), PARENT)
  useLayoutEffect(() => {
    registry.setNodeHue(id, hue)
  }, [registry, id, hue])

  const style: CssVariableStyle = { "--mtnt-flow-node-columns": columns }

  return (
    <div
      className={cn(
        css["base"],
        hueCss[hue ?? "neutral"],
        isSelected && css["is-selected"],
        className
      )}
      style={style}>
      <Box
        className={css["frame"]}
        classNames={{ title: css["tab"], body: css["body"] }}
        titleVariant="tab"
        title={
          <span className={css["title"]}>
            {icon === undefined ? undefined : (
              <span className={css["icon"]}>{icon}</span>
            )}
            <span className={css["name"]}>{title}</span>
            {hasDraft ? <span aria-label="not saved">*</span> : undefined}
          </span>
        }>
        <div className={css["content"]}>{children}</div>
      </Box>
      <StatusLine
        isSelected={isSelected}
        backend={backend}
        mode={mode}
        run={run}
        runLabel={`Run ${id}`}
        onRun={
          hasRunButton && onRun !== undefined
            ? () => {
                onRun(id)
              }
            : undefined
        }
      />
    </div>
  )
}

FlowNode.displayName = "MTNTFlowNode"

export { FlowNode }
export type { FlowNodeProps }
