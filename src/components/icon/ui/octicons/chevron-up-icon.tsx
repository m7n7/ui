import type { FC } from "react"

import { Icon } from "../icon.js"
import type { OcticonProps } from "../icon.js"

/**
 * Draw the Octicon `chevron-up` as an inline SVG.
 *
 * Path from @primer/octicons, MIT, see ./OCTICONS-LICENSE.txt
 *
 * @example
 * <ChevronUpIcon aria-label="Show less" />
 */
const ChevronUpIcon: FC<OcticonProps> = props => (
  <Icon {...props}>
    <path d="M3.22 10.53a.749.749 0 0 1 0-1.06l4.25-4.25a.749.749 0 0 1 1.06 0l4.25 4.25a.749.749 0 1 1-1.06 1.06L8 6.811 4.28 10.53a.749.749 0 0 1-1.06 0Z" />
  </Icon>
)

ChevronUpIcon.displayName = "ASD14ChevronUpIcon"

export { ChevronUpIcon }
