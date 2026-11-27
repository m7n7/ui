import type { FC } from "react"

import { Icon } from "../icon.js"
import type { OcticonProps } from "../icon.js"

/**
 * Draw the Octicon `kebab-horizontal` as an inline SVG.
 *
 * Path from @primer/octicons, MIT, see ./OCTICONS-LICENSE.txt
 *
 * @example
 * <KebabHorizontalIcon aria-label="More" />
 */
const KebabHorizontalIcon: FC<OcticonProps> = props => (
  <Icon {...props}>
    <path d="M8 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM1.5 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm13 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
  </Icon>
)

KebabHorizontalIcon.displayName = "ASD14KebabHorizontalIcon"

export { KebabHorizontalIcon }
