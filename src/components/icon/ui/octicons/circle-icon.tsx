import type { FC } from "react"

import { Icon } from "../icon.js"
import type { OcticonProps } from "../icon.js"

/**
 * Draw the Octicon `circle` as an inline SVG.
 *
 * Path from @primer/octicons, MIT, see ./OCTICONS-LICENSE.txt
 *
 * @example
 * <CircleIcon aria-label="Not selected" />
 */
const CircleIcon: FC<OcticonProps> = props => (
  <Icon {...props}>
    <path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Zm8-6.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Z" />
  </Icon>
)

CircleIcon.displayName = "ASD14CircleIcon"

export { CircleIcon }
