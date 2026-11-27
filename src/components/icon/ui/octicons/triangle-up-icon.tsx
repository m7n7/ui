import type { FC } from "react"

import { Icon } from "../icon.js"
import type { OcticonProps } from "../icon.js"

/**
 * Draw the Octicon `triangle-up` as an inline SVG.
 *
 * Path from @primer/octicons, MIT, see ./OCTICONS-LICENSE.txt
 *
 * @example
 * <TriangleUpIcon aria-label="Sort ascending" />
 */
const TriangleUpIcon: FC<OcticonProps> = props => (
  <Icon {...props}>
    <path d="m4.427 9.573 3.396-3.396a.25.25 0 0 1 .354 0l3.396 3.396a.25.25 0 0 1-.177.427H4.604a.25.25 0 0 1-.177-.427Z" />
  </Icon>
)

TriangleUpIcon.displayName = "ASD14TriangleUpIcon"

export { TriangleUpIcon }
