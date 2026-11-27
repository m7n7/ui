import type { FC } from "react"

import { Icon } from "../icon.js"
import type { OcticonProps } from "../icon.js"

/**
 * Draw the Octicon `triangle-down` as an inline SVG.
 *
 * Path from @primer/octicons, MIT, see ./OCTICONS-LICENSE.txt
 *
 * @example
 * <TriangleDownIcon aria-label="Sort descending" />
 */
const TriangleDownIcon: FC<OcticonProps> = props => (
  <Icon {...props}>
    <path d="m4.427 7.427 3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" />
  </Icon>
)

TriangleDownIcon.displayName = "ASD14TriangleDownIcon"

export { TriangleDownIcon }
