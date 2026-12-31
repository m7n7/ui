import type { FC } from "react"

import { Icon } from "../icon.js"
import type { OcticonProps } from "../icon.js"

/**
 * Draw a brain with its left half filled as an inline SVG, eg.
 * for a language model: language sits mostly in the left half.
 *
 * The outlines of the two halves of `brain` from lucide-static 1.96.0, ISC, see
 * ./LUCIDE-LICENSE.txt. Lucide draws on a 24px grid, so the paths scale by 2/3
 * to the kit's 16px
 *
 * @example
 * <LeftBrainIcon aria-label="LLM" />
 */
const LeftBrainIcon: FC<OcticonProps> = props => (
  <Icon {...props}>
    <g transform="scale(0.666667)" stroke="currentcolor" strokeWidth="1.5">
      <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
      <path
        fill="none"
        d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"
      />
    </g>
  </Icon>
)

LeftBrainIcon.displayName = "MTNTLeftBrainIcon"

export { LeftBrainIcon }
