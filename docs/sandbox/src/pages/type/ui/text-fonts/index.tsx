import type { FC } from "react"

import css from "./index.module.css"

// The text fonts, each with its version and the scale that fits its glyph
// to one column
const TEXT_FONTS = [
  ["jetbrains-mono", "JetBrains Mono 2.304, at 13.333px"],
  ["fira-code", "Fira Code 6.2, at 13.333px, scaled by 97.5%"],
  ["monaspace-neon", "Monaspace Neon 1.400, at 13.333px, scaled by 96.774%"],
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
    <dl className="stack-1">
      {TEXT_FONTS.map(([font, name]) => (
        <div key={font}>
          <dt className="font-bold">{name}</dt>
          <dd className={css["rows"]} data-asd14-code-font={font}>
            {lines}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export { TextFonts }
