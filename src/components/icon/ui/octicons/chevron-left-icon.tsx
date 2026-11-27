import type { FC } from "react"

import { Icon } from "../icon.js"
import type { OcticonProps } from "../icon.js"

/**
 * Draw the Octicon `chevron-left` as an inline SVG.
 *
 * Path from @primer/octicons, MIT, see ./OCTICONS-LICENSE.txt
 *
 * @example
 * <ChevronLeftIcon aria-label="Previous" />
 */
const ChevronLeftIcon: FC<OcticonProps> = props => (
  <Icon {...props}>
    <path d="M9.78 12.78a.75.75 0 0 1-1.06 0L4.47 8.53a.75.75 0 0 1 0-1.06l4.25-4.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042L6.06 8l3.72 3.72a.75.75 0 0 1 0 1.06Z" />
  </Icon>
)

ChevronLeftIcon.displayName = "ASD14ChevronLeftIcon"

export { ChevronLeftIcon }
