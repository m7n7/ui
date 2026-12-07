import { DescriptionList } from "@asd14/ui"
import type { FC } from "react"

import css from "./index.module.css"

// The text fonts, each with its version and the scale that fits its glyph
// to one column
const TEXT_FONTS = [
  ["jetbrains-mono", "JetBrains Mono 2.304, at 13.333px"],
  ["fira-code", "Fira Code 6.2, at 13.333px, scaled by 97.5%"],
  ["gohu", "Gohu, traced from its bitmaps, at 13.333px"],
] as const

/**
 * Show the same lines in each text font. `data-asd14-code-font` on an element
 * picks the font for its children.
 *
 * @example
 * <TextFonts />
 */
const TextFonts: FC = () => {
  const lines = [
    "The quick brown fox jumps over the lazy dog",
    "const unit = { column: 8, row: 16 }",
    "// 0O 1lI {} [] () => != === [■] (•) ├─┤",
  ].join("\n")

  return (
    <DescriptionList
      layout="stacked"
      items={TEXT_FONTS.map(([font, name]) => ({
        term: name,
        details: (
          <div className={css["rows"]} data-asd14-code-font={font}>
            {lines}
          </div>
        ),
      }))}
    />
  )
}

export { TextFonts }
