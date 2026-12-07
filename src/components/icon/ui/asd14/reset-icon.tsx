import type { FC } from "react"

import { Icon } from "../icon.js"
import type { OcticonProps } from "../icon.js"

/**
 * Draw a circle that turns back on itself, counter-clockwise, as an inline
 * SVG, eg. for a button that resets a view.
 *
 * The circle of the Octicon `history`, without the clock's hands. Path from
 * @primer/octicons, MIT, see ../octicons/OCTICONS-LICENSE.txt
 *
 * @example
 * <ResetIcon aria-label="Reset the camera" />
 */
const ResetIcon: FC<OcticonProps> = props => (
  <Icon {...props}>
    <path d="m.427 1.927 1.215 1.215a8.002 8.002 0 1 1-1.6 5.685.75.75 0 1 1 1.493-.154 6.5 6.5 0 1 0 1.18-4.458l1.358 1.358A.25.25 0 0 1 3.896 6H.25A.25.25 0 0 1 0 5.75V2.104a.25.25 0 0 1 .427-.177Z" />
  </Icon>
)

ResetIcon.displayName = "ASD14ResetIcon"

export { ResetIcon }
