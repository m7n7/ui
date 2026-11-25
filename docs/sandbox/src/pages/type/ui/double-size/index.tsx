import type { FC } from "react"

import css from "./index.module.css"

/**
 * Show a line of the text font at 26.667px, where each glyph fills 2 columns
 * and 2 rows.
 *
 * @example
 * <DoubleSize />
 */
const DoubleSize: FC = () => (
  <div className={css["line"]}>The quick brown fox jumps over the lazy dog</div>
)

export { DoubleSize }
