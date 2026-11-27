import type { FC } from "react"

import { Icon } from "../icon.js"
import type { OcticonProps } from "../icon.js"

/**
 * Draw the Octicon `dot-fill` as an inline SVG.
 *
 * Path from @primer/octicons, MIT, see ./OCTICONS-LICENSE.txt
 *
 * @example
 * <DotFillIcon aria-label="Online" />
 */
const DotFillIcon: FC<OcticonProps> = props => (
  <Icon {...props}>
    <path d="M8 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z" />
  </Icon>
)

DotFillIcon.displayName = "ASD14DotFillIcon"

export { DotFillIcon }
