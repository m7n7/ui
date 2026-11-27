import type { FC } from "react"

import { Icon } from "../icon.js"
import type { OcticonProps } from "../icon.js"

/**
 * Draw the Octicon `chevron-down` as an inline SVG.
 *
 * Path from @primer/octicons, MIT, see ./OCTICONS-LICENSE.txt
 *
 * @example
 * <ChevronDownIcon aria-label="Show more" />
 */
const ChevronDownIcon: FC<OcticonProps> = props => (
  <Icon {...props}>
    <path d="M12.78 5.22a.749.749 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.06 0L3.22 6.28a.749.749 0 1 1 1.06-1.06L8 8.939l3.72-3.719a.749.749 0 0 1 1.06 0Z" />
  </Icon>
)

ChevronDownIcon.displayName = "ASD14ChevronDownIcon"

export { ChevronDownIcon }
