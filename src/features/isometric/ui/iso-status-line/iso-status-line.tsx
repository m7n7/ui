import type { FC } from "react"

import css from "./iso-status-line.module.css"
import { ResetIcon } from "../../../../components/icon/ui/asd14/reset-icon.js"
import { GearIcon } from "../../../../components/icon/ui/octicons/gear-icon.js"
import { QuestionIcon } from "../../../../components/icon/ui/octicons/question-icon.js"
import { TerminalIcon } from "../../../../components/icon/ui/octicons/terminal-icon.js"
import { PowerlineSegment } from "../../../../components/powerline/powerline-segment.js"
import { Powerline } from "../../../../components/powerline/powerline.js"
import { cn } from "../../../../utils/cn.js"
import { formatKey } from "../../../../utils/keys.js"
import { useKeyboard } from "../../../keyboard/hooks/keyboard/keyboard.js"
import { ISO_KEYS } from "../../keys.js"
import type { IsoWorkspaceLabels } from "../../labels.js"
import type { IsoCamera, IsoMode } from "../../types.js"

type IsoStatusLineProps = {
  mode: IsoMode
  /** The name of the plane in view */
  planeName: string
  camera: IsoCamera
  onModeChange: (mode: IsoMode) => void
  onHome: () => void
  onSettings: () => void
  isDebugOpen: boolean
  onDebug: () => void
  isKeysOpen: boolean
  onKeys: () => void
  labels: IsoWorkspaceLabels
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
}

/**
 * The bottom row of a workspace, as nvim's status line: the mode and the
 * plane on the left; on the right the actions, soft and parted by thin
 * chevrons, then the camera's zoom and angle, filled, and its cell brightest. Each
 * segment says what it is in a tooltip, a key or a gesture before its name,
 * as the key bar shows it, and the ones that act are buttons. The
 * mode loses its color while the layer around the status line is not active.
 */
const IsoStatusLine: FC<IsoStatusLineProps> = ({
  mode,
  planeName,
  camera,
  onModeChange,
  onHome,
  onSettings,
  isDebugOpen,
  onDebug,
  isKeysOpen,
  onKeys,
  labels,
  className,
}) => {
  const isEdit = mode === "edit"
  // Dim while the workspace's layer is not active, as nvim dims the status
  // line of a window without the focus
  const [{ isActive }] = useKeyboard()
  const other = isEdit ? ISO_KEYS.normal : ISO_KEYS.edit

  return (
    <div className={cn(css["base"], className)}>
      <Powerline>
        <PowerlineSegment
          tone={isActive ? (isEdit ? "success" : "accent") : undefined}
          tooltip={
            <span>
              <kbd>{formatKey(other.binding)}</kbd> {labels.switchTo}{" "}
              {labels[other.name].toUpperCase()}
            </span>
          }
          onClick={() => {
            onModeChange(isEdit ? "normal" : "edit")
          }}>
          {(isEdit ? labels.edit : labels.normal).toUpperCase()}
        </PowerlineSegment>
        <PowerlineSegment tooltip={labels.plane}>{planeName}</PowerlineSegment>
      </Powerline>
      <Powerline direction="left" className={css["end"]}>
        <PowerlineSegment
          variant="soft"
          aria-label={labels.home}
          tooltip={
            <span>
              <kbd>{formatKey(ISO_KEYS.home.binding)}</kbd> {labels.home}
            </span>
          }
          onClick={onHome}>
          <ResetIcon />
        </PowerlineSegment>
        <PowerlineSegment
          variant="soft"
          aria-label={labels.debug}
          tooltip={labels.debug}
          tone={isDebugOpen ? "accent" : undefined}
          isPressed={isDebugOpen}
          onClick={onDebug}>
          <TerminalIcon />
        </PowerlineSegment>
        <PowerlineSegment
          variant="soft"
          aria-label={labels.help}
          tooltip={
            <span>
              <kbd>{formatKey(ISO_KEYS.help.binding)}</kbd> {labels.help}
            </span>
          }
          tone={isKeysOpen ? "accent" : undefined}
          isPressed={isKeysOpen}
          onClick={onKeys}>
          <QuestionIcon />
        </PowerlineSegment>
        <PowerlineSegment
          variant="soft"
          aria-label={labels.settings}
          tooltip={labels.settings}
          onClick={onSettings}>
          <GearIcon />
        </PowerlineSegment>
        <PowerlineSegment
          className={css["mid"]}
          tooltip={
            <span>
              {labels.keyZoom}, {labels.angle}
              {"\n"}
              <b>{labels.gestureZoom}</b> {labels.keyZoom}
              {"\n"}
              <b>{labels.gestureTurn}</b> {labels.keyTurn}
            </span>
          }>
          {Math.round(camera.zoom * 100)}% {Math.round(camera.angle) % 360}°
        </PowerlineSegment>
        <PowerlineSegment
          tooltip={
            <span>
              {labels.cell}
              {"\n"}
              <b>{labels.gestureMove}</b> {labels.keyMove}
            </span>
          }>
          {Math.round(camera.x)},{Math.round(camera.y)}
        </PowerlineSegment>
      </Powerline>
    </div>
  )
}

IsoStatusLine.displayName = "ASD14IsoStatusLine"

export { IsoStatusLine }
export type { IsoStatusLineProps }
