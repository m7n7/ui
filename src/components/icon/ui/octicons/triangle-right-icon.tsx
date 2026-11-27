import type { FC } from "react"

import { Icon } from "../icon.js"
import type { OcticonProps } from "../icon.js"

/**
 * Draw the Octicon `triangle-right` as an inline SVG.
 *
 * Path from @primer/octicons, MIT, see ./OCTICONS-LICENSE.txt
 *
 * @example
 * <TriangleRightIcon aria-label="Expand" />
 */
const TriangleRightIcon: FC<OcticonProps> = props => (
  <Icon {...props}>
    <path d="m6.427 4.427 3.396 3.396a.25.25 0 0 1 0 .354l-3.396 3.396A.25.25 0 0 1 6 11.396V4.604a.25.25 0 0 1 .427-.177Z" />
  </Icon>
)

TriangleRightIcon.displayName = "ASD14TriangleRightIcon"

export { TriangleRightIcon }
