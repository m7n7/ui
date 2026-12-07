import type { FC } from "react"

import { Icon } from "../icon.js"
import type { OcticonProps } from "../icon.js"

/**
 * Draw a keyboard as an inline SVG: a frame, a row of keys and a space bar.
 * Octicons has none, so the kit draws it in their style: 1.5px lines and
 * rounded corners on the 16px grid.
 *
 * @example
 * <KeyboardIcon aria-label="Keys" />
 */
const KeyboardIcon: FC<OcticonProps> = props => (
  <Icon {...props}>
    <path d="M0 4.25C0 3.284.784 2.5 1.75 2.5h12.5c.966 0 1.75.784 1.75 1.75v7.5a1.75 1.75 0 0 1-1.75 1.75H1.75A1.75 1.75 0 0 1 0 11.75Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h12.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z" />
    <path d="M3 5.5h1.5V7H3Zm2.75 0h1.5V7h-1.5Zm3 0h1.5V7h-1.5Zm2.75 0H13V7h-1.5ZM4.5 9h7v1.5h-7Z" />
  </Icon>
)

KeyboardIcon.displayName = "ASD14KeyboardIcon"

export { KeyboardIcon }
