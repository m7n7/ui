import { GridBox } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

import css from "./index.module.css"

// The text fonts, for the line sample
const TEXT_FONTS = [
  ["jetbrains-mono", "JetBrains Mono"],
  ["fira-code", "Fira Code"],
  ["gohu", "Gohu"],
] as const

type FontBoxProps = {
  /** The text font, as `data-asd14-code-font` takes it */
  font: string
  /** The font's name, in the title row */
  name: string
  /** The lines to draw in the font */
  sample: string
}

/** A GridBox that draws a sample in one text font, with its own Grid checkbox */
const FontBox: FC<FontBoxProps> = ({ font, name, sample }) => {
  const [hasGrid, setHasGrid] = useState(false)

  return (
    <GridBox title={name} hasGrid={hasGrid} onChange={setHasGrid}>
      <div className={css["rows"]} data-asd14-code-font={font}>
        {sample}
      </div>
    </GridBox>
  )
}

/**
 * The same sample in each text font, side by side, each in its own GridBox
 * titled with the font.
 *
 * @example
 * <LineGlyphs />
 */
const LineGlyphs: FC = () => {
  const sample = [
    "┌─┬┐  ╔═╦╗  ╓─╥╖  ╒═╤╕",
    "│ ││  ║ ║║  ║ ║║  │ ││",
    "├─┼┤  ╠═╬╣  ╟─╫╢  ╞═╪╡",
    "└─┴┘  ╚═╩╝  ╙─╨╜  ╘═╧╛",
    "┌───────────────────┐",
    "│  ╔═══╗ Some Text  │▒",
    "│  ╚═╦═╝ in the box │▒",
    "╞═╤══╩══╤═══════════╡▒",
    "│ ├──┬──┤           │▒",
    "│ └──┴──┘           │▒",
    "└───────────────────┘▒",
    " ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒",
  ].join("\n")

  return (
    <div className="grid grid-cols-3 gap-1">
      {TEXT_FONTS.map(([font, name]) => (
        <FontBox key={font} font={font} name={name} sample={sample} />
      ))}
    </div>
  )
}

export { LineGlyphs }
