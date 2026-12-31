import type { FC } from "react"

import { Icon } from "../icon.js"
import type { OcticonProps } from "../icon.js"

/**
 * Draw the Octicon `sparkle-fill` as an inline SVG.
 *
 * Path from @primer/octicons, MIT, see ./OCTICONS-LICENSE.txt
 *
 * @example
 * <SparkleFillIcon aria-label="Language model" />
 */
const SparkleFillIcon: FC<OcticonProps> = props => (
  <Icon {...props}>
    <path d="M7.53 1.282a.5.5 0 0 1 .94 0l.478 1.306a7.492 7.492 0 0 0 4.464 4.464l1.305.478a.5.5 0 0 1 0 .94l-1.305.478a7.492 7.492 0 0 0-4.464 4.464l-.478 1.305a.5.5 0 0 1-.94 0l-.478-1.305a7.492 7.492 0 0 0-4.464-4.464L1.282 8.47a.5.5 0 0 1 0-.94l1.306-.478a7.492 7.492 0 0 0 4.464-4.464Z" />
  </Icon>
)

SparkleFillIcon.displayName = "MTNTSparkleFillIcon"

export { SparkleFillIcon }
