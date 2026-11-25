import { GridBox } from "@asd14/ui"
import { useSettings } from "@self/features/settings/index.ts"
import type { FC } from "react"

import css from "./index.module.css"

// The text fonts, for the line sample
const TEXT_FONTS = [
  ["jetbrains-mono", "JetBrains Mono"],
  ["fira-code", "Fira Code"],
  ["monaspace-neon", "Monaspace Neon"],
] as const

/**
 * The same sample in each text font, side by side, each in its own GridBox
 * titled with the font.
 *
 * @example
 * <LineGlyphs />
 */
const LineGlyphs: FC = () => {
  const [{ gridStyle }] = useSettings()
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
        <GridBox key={font} title={name} gridStyle={gridStyle}>
          <div className={css["rows"]} data-asd14-code-font={font}>
            {sample}
          </div>
        </GridBox>
      ))}
    </div>
  )
}

export { LineGlyphs }
