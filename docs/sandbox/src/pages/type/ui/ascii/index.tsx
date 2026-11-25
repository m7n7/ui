import type { FC } from "react"

import css from "./index.module.css"

/**
 * Show the printable ASCII characters, 32 per row, as an ASCII table lays them
 * out, in the regular and the bold face of the text font.
 *
 * @example
 * <Ascii />
 */
const Ascii: FC = () => {
  const ascii = Array.from({ length: 0x7f - 0x20 }, (_, index) =>
    String.fromCodePoint(0x20 + index)
  ).join("")
  const rows = [ascii.slice(0, 32), ascii.slice(32, 64), ascii.slice(64)].join(
    "\n"
  )

  return (
    <div className={css["characters"]}>
      <div className={css["rows"]}>{rows}</div>
      <div className={css["rows-bold"]}>{rows}</div>
    </div>
  )
}

export { Ascii }
