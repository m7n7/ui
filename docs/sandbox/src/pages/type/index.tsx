import { Heading } from "@asd14/ui"
import { Example } from "@self/features/example/index.tsx"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import { ROUTES } from "@self/utils/routes.ts"
import type { FC } from "react"
import { Link } from "react-router"

import css from "./index.module.css"
import { META } from "./meta.ts"

// The printable ASCII characters, 32 per row, as an ASCII table lays them out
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

// The text fonts, each with its version and the scale that fits its glyph
// to one column
const TEXT_FONTS = [
  ["jetbrains-mono", "JetBrains Mono 2.304, at 13.333px"],
  ["fira-code", "Fira Code 6.2, at 13.333px, scaled by 97.5%"],
  ["monaspace-neon", "Monaspace Neon 1.400, at 13.333px, scaled by 96.774%"],
] as const

// The same lines in each text font. `data-asd14-code-font` on an element picks the
// font for its children
const TextFonts: FC = () => {
  const lines = [
    "The quick brown fox jumps over the lazy dog",
    "const unit = { column: 8, row: 16 }",
    "// 0O 1lI {} [] () => != === [■] (•) ├─┤",
  ].join("\n")

  return (
    <dl className="grid gap-1">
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

const TypePage: FC = () => (
  <>
    <PageHeader title={META.title}>
      <InlineCode text="One text font draws the UI, the prose, the headings and the code, at 13.333px on one row, or at 26.667px on two rows: JetBrains Mono, Fira Code or Monaspace Neon, each with a regular and a bold face. Each fills one column per glyph and puts its baseline on pixel 13 of the row. Cell Lines draws the line, block and shape glyphs in each." />{" "}
      <Link to={ROUTES.icons}>{ROUTES.icons}</Link> lists the font of each line,
      block and shape glyph.
    </PageHeader>
    <Example
      title="ASCII"
      description="The printable ASCII characters of the text font, from space, 0x20, to `~`, 0x7E, 32 per row."
      code={`
<p className="font-mono">{"!\\"#$%&'()*+,-./0123456789:;<=>?"}</p>
<p className="font-mono font-bold">{"@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\\\]^_"}</p>
`}>
      <Ascii />
    </Example>
    <Example
      title="Double size"
      description="At 26.667px, each glyph fills 2 columns and 2 rows."
      code={`
<p
  style={{
    fontSize: "var(--asd14-font-size-mono-double)",
    lineHeight: "calc(2 * var(--asd14-unit-row))",
  }}>
  The quick brown fox jumps over the lazy dog
</p>
`}>
      <div className={css["line"]}>
        The quick brown fox jumps over the lazy dog
      </div>
    </Example>
    <Example
      title="Headings"
      description="One size above the base, so the levels below `h1` step down by case and color."
      code={`
<Heading level={1}>Level 1, at 26.667px</Heading>
<Heading level={2}>Level 2, in uppercase</Heading>
<Heading level={3}>Level 3, the base</Heading>
<h4>Level 4, a plain h4 in the secondary color</h4>
`}>
      <div className="grid gap-1">
        <Heading level={1}>Level 1, at 26.667px</Heading>
        <Heading level={2}>Level 2, in uppercase</Heading>
        <Heading level={3}>Level 3, the base</Heading>
        <h4>Level 4, a plain h4 in the secondary color</h4>
      </div>
    </Example>
    <Example
      title="Text fonts"
      description='The three text fonts. `setCodeFont("fira-code")` from `useTheme` picks one for the app, `data-asd14-code-font="fira-code"` for one element. Each fills one cell per glyph.'
      code={`
<p data-asd14-code-font="fira-code">The quick brown fox jumps over the lazy dog</p>
<p data-asd14-code-font="jetbrains-mono">{"const unit = { column: 8, row: 16 }"}</p>
<p data-asd14-code-font="monaspace-neon">{"// 0O 1lI {} [] () => != ==="}</p>
`}>
      <TextFonts />
    </Example>
    <Example
      title="Prose"
      description="The prose and the code beside it, one line per row."
      code={`
<p>
  The text font draws the prose at 13.333px, one row per line. The code next
  to it takes the same font and the same rows.
</p>
<pre>{"$ grep unit- system.css\\n  --asd14-unit-column: 8px;"}</pre>
`}>
      <div className="flex items-start gap-2">
        <p className="max-width-sm">
          The text font draws the prose at 13.333px, one row per line. The code
          next to it takes the same font and the same rows. So each line of code
          sits beside a line of prose.
        </p>
        <pre>
          {[
            "$ grep unit- system.css",
            "  --asd14-unit-column: 8px;",
            "  --asd14-unit-row: 16px;",
            "$ grep font-size-mono: system.css",
            "  --asd14-font-size-mono: calc(var(--asd14-unit-column) / 0.6);",
          ].join("\n")}
        </pre>
      </div>
    </Example>
  </>
)

export { TypePage }
