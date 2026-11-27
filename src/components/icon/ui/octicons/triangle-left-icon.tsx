import type { FC } from "react"

import { Icon } from "../icon.js"
import type { OcticonProps } from "../icon.js"

/**
 * Draw the Octicon `triangle-left` as an inline SVG.
 *
 * Path from @primer/octicons, MIT, see ./OCTICONS-LICENSE.txt
 *
 * @example
 * <TriangleLeftIcon aria-label="Collapse" />
 */
const TriangleLeftIcon: FC<OcticonProps> = props => (
  <Icon {...props}>
    <path d="M9.573 4.427 6.177 7.823a.25.25 0 0 0 0 .354l3.396 3.396a.25.25 0 0 0 .427-.177V4.604a.25.25 0 0 0-.427-.177Z" />
  </Icon>
)

TriangleLeftIcon.displayName = "ASD14TriangleLeftIcon"

export { TriangleLeftIcon }
