import type { FC, ReactElement, ReactNode } from "react"

import css from "./status-line.module.css"
import {
  AlertIcon,
  CheckIcon,
  PlayIcon,
  XIcon,
} from "../../../../components/icon/index.js"
import { PowerlineSegment } from "../../../../components/powerline/powerline-segment.js"
import { Powerline } from "../../../../components/powerline/powerline.js"
import { Spinner } from "../../../../components/spinner/spinner.js"
import type { Tone } from "../../../../components/types.js"
import { cn } from "../../../../utils/cn.js"
import type { NodeRun } from "../../types.js"

type StatusLineProps = {
  isSelected: boolean
  /** What runs the node, eg. a logo and `postgres` */
  backend: ReactNode
  /** What the backend is asked for, eg. `noul` of Jev */
  mode: ReactNode
  run: NodeRun | undefined
  /** Without it, the line does not draw a Run button */
  onRun: (() => void) | undefined
  /** Names the Run button, eg. "Run quotes" */
  runLabel: string
}

const formatDuration = (milliseconds: number): string =>
  milliseconds < 1000
    ? `${Math.round(milliseconds)}ms`
    : `${(milliseconds / 1000).toFixed(1)}s`

const toCount = (
  tone: Tone,
  {
    icon,
    count,
    tooltip,
  }: { icon: ReactElement; count: number | undefined; tooltip: string }
) => (
  <PowerlineSegment key={tone} variant="soft" tone={tone} tooltip={tooltip}>
    {icon}
    {count === undefined ? undefined : (
      <span className={css["count"]}>{count}</span>
    )}
  </PowerlineSegment>
)

/** The errors and the warnings of the last run, and a check when it is done */
const toCounts = ({
  status,
  errors = [],
  warnings = [],
  duration,
}: NodeRun) => {
  const time = duration === undefined ? "" : ` in ${formatDuration(duration)}`

  return [
    errors.length === 0 && status !== "failed"
      ? undefined
      : toCount("error", {
          icon: <XIcon aria-label="errors" />,
          count: errors.length === 0 ? undefined : errors.length,
          tooltip: errors.length === 0 ? "Failed" : errors.join("\n"),
        }),
    warnings.length === 0
      ? undefined
      : toCount("warning", {
          icon: <AlertIcon aria-label="warnings" />,
          count: warnings.length,
          tooltip: warnings.join("\n"),
        }),
    status === "failed"
      ? undefined
      : toCount("success", {
          icon: <CheckIcon aria-label="done" />,
          count: undefined,
          tooltip: `Done${time}`,
        }),
  ]
}

const toRunSegments = (run: NodeRun) => {
  switch (run.status) {
    case "running":
      return (
        <PowerlineSegment variant="soft">
          <Spinner aria-label="Running" />
          running
        </PowerlineSegment>
      )
    case "waiting":
      return <PowerlineSegment variant="soft">waiting</PowerlineSegment>
    case "done":
    case "failed":
      return toCounts(run)
  }
}

/**
 * The status line of a node, on the bottom of its frame, as the one of vim: what runs it on the
 * left, and how its last run went on the right.
 */
const StatusLine: FC<StatusLineProps> = ({
  isSelected,
  backend,
  mode,
  run,
  onRun,
  runLabel,
}) => {
  const canRun = onRun !== undefined && run?.status !== "running"

  return (
    <div className={cn(css["base"], isSelected && css["is-selected"])}>
      {backend === undefined ? undefined : (
        <Powerline className={css["backend"]}>
          <PowerlineSegment>{backend}</PowerlineSegment>
          {mode === undefined ? undefined : (
            <PowerlineSegment className={css["mode"]}>
              <span className={css["text"]}>{mode}</span>
            </PowerlineSegment>
          )}
        </Powerline>
      )}
      {!canRun && run === undefined ? undefined : (
        <Powerline direction="left" className={css["run"]}>
          {canRun ? (
            <PowerlineSegment
              variant="soft"
              aria-label={runLabel}
              tooltip="Run"
              onClick={onRun}>
              <PlayIcon />
            </PowerlineSegment>
          ) : undefined}
          {run === undefined ? undefined : toRunSegments(run)}
        </Powerline>
      )}
    </div>
  )
}

StatusLine.displayName = "MTNTFlowStatusLine"

export { StatusLine }
