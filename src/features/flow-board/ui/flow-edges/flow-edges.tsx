import type { FC } from "react"

import css from "./flow-edges.module.css"
import { CELL } from "../../../../utils/cell-size.js"
import { cn } from "../../../../utils/cn.js"
import type { FlowBoardEdge, NodeHue } from "../../types.js"
import hueCss from "../hue.module.css"

/** An edge between two ports the board has measured */
type EdgeLine = {
  edge: FlowBoardEdge
  /** Tells the edge apart from the others. Two edges can have one `label` */
  key: string
  /** Names the edge, eg. "quotes.rows to chart.points" */
  label: string
  path: string
  isSelected: boolean
  /** Whether the edge is unrelated to the selection */
  isMuted: boolean
  /** The hue of the selected node the edge ends at, if any */
  hue: NodeHue | "neutral" | undefined
  /** Why the output no longer fits the input */
  problem: string | undefined
}

type FlowEdgesProps = {
  lines: readonly EdgeLine[]
  /** The path of the edge the user draws, if any */
  pendingPath: string | undefined
  /** Whether the board refuses the edge the user draws */
  isPendingRefused: boolean
  onSelect: (edge: FlowBoardEdge) => void
  /** The pointer entered or left an edge */
  onHover: (edge: FlowBoardEdge | undefined) => void
}

const toLineClass = ({ isSelected, isMuted, hue, problem }: EdgeLine): string =>
  cn(
    hue !== undefined && hueCss[hue],
    hue !== undefined && css["is-active"],
    isSelected && css["is-selected"],
    problem !== undefined && css["is-broken"],
    isMuted && css["is-muted"]
  )

/** The edges of a board, as one SVG under its nodes. */
const FlowEdges: FC<FlowEdgesProps> = ({
  lines,
  pendingPath,
  isPendingRefused,
  onSelect,
  onHover,
}) => (
  <svg className={css["base"]} viewBox={`0 0 ${CELL.width} ${CELL.height}`}>
    {lines.map(line => {
      const { edge, key, label, path, isSelected, problem } = line
      const select = () => {
        onSelect(edge)
      }

      return (
        <g
          key={key}
          className={cn(css["edge"], toLineClass(line))}
          role="button"
          aria-label={problem === undefined ? label : `${label}: ${problem}`}
          aria-pressed={isSelected}
          tabIndex={0}
          data-mtnt-flow-edge={label}
          onFocus={select}
          onClick={select}
          onPointerEnter={() => {
            onHover(edge)
          }}
          onPointerLeave={() => {
            onHover(undefined)
          }}>
          <path className={css["target"]} d={path} />
          <path className={css["line"]} d={path} />
        </g>
      )
    })}
    {/* Again, over the muted lines they share a path with. A new order of the edges
        above would take the focus from the selected one */}
    {lines.some(({ isMuted }) => isMuted)
      ? lines
          .filter(({ isMuted }) => !isMuted)
          .map(line => (
            <g key={line.key} className={toLineClass(line)} aria-hidden="true">
              <path className={css["line"]} d={line.path} />
            </g>
          ))
      : undefined}
    {pendingPath === undefined ? undefined : (
      <path
        className={cn(
          css["line"],
          css["is-pending"],
          isPendingRefused && css["is-refused"]
        )}
        d={pendingPath}
      />
    )}
  </svg>
)

FlowEdges.displayName = "MTNTFlowEdges"

export { FlowEdges }
export type { EdgeLine }
