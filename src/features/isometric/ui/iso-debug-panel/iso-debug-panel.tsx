import type { FC } from "react"

import css from "./iso-debug-panel.module.css"
import { Box } from "../../../../components/box/box.js"
import { DescriptionList } from "../../../../components/description-list/description-list.js"
import type { DescriptionListItem } from "../../../../components/description-list/description-list.js"
import { Overlay } from "../../../../components/overlay/overlay.js"
import type { IsoCamera, IsoMode } from "../../types.js"

/** The longest id the Debug box shows whole. A longer one keeps its start */
const ID_LENGTH = 16

/**
 * Format a block id to fit the Debug box: whole up to 16 letters, else its
 * start and an ellipsis.
 *
 * @example
 * formatShortId("0b7585ae-a5b8-491a-8534-89b3e2eea124") // => "0b7585ae-a5b8-4…"
 */
const formatShortId = (id: string | undefined): string =>
  id === undefined
    ? "-"
    : id.length > ID_LENGTH
      ? `${id.slice(0, ID_LENGTH - 1)}…`
      : id

/**
 * Turn the scene's numbers into the items of the debug overlay.
 *
 * @example
 * toDebugItems({ camera, mode: "normal", selectedBlockId: undefined, blockCount: 3 })[1]
 * // => { term: "camera", details: <code>1.00, 0.00</code> }
 */
const toDebugItems = ({
  camera,
  mode,
  selectedBlockId,
  blockCount,
}: {
  camera: IsoCamera
  mode: IsoMode
  selectedBlockId: string | undefined
  blockCount: number
}): DescriptionListItem[] =>
  [
    ["mode", mode],
    ["camera", `${camera.x.toFixed(2)}, ${camera.y.toFixed(2)}`],
    ["cell", `${Math.round(camera.x)}, ${Math.round(camera.y)}`],
    ["zoom", camera.zoom.toFixed(3)],
    ["angle", `${camera.angle.toFixed(1)}°`],
    ["selectedId", formatShortId(selectedBlockId)],
    ["blocks", String(blockCount)],
  ].map(([term, detail]) => ({ term, details: <code>{detail}</code> }))

type IsoDebugPanelProps = {
  /** The panel's title, eg. "Debug" */
  title: string
  camera: IsoCamera
  mode: IsoMode
  selectedBlockId: string | undefined
  blockCount: number
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
}

/**
 * The scene's numbers in a panel at the top right, over the scene: the mode,
 * the camera, the selection and the count of blocks. The pointer passes
 * through it, so the scene keeps its drag, its wheel and its clicks.
 *
 * @example
 * <IsoDebugPanel
 *   selectedBlockId={undefined}
 *   title="Debug"
 *   camera={camera}
 *   mode="normal"
 *   blockCount={3}
 * />
 */
const IsoDebugPanel: FC<IsoDebugPanelProps> = ({
  title,
  camera,
  mode,
  selectedBlockId,
  blockCount,
  className,
}) => (
  <Overlay className={className} placement="top-right">
    <Box
      className={css["box"]}
      title={title}
      titleVariant="legend"
      hasShadow={true}>
      <DescriptionList
        items={toDebugItems({ camera, mode, selectedBlockId, blockCount })}
      />
    </Box>
  </Overlay>
)

IsoDebugPanel.displayName = "ASD14IsoDebugPanel"

export { IsoDebugPanel }
export type { IsoDebugPanelProps }
