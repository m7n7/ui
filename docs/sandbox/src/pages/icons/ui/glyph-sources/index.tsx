import { Checkbox, CheckIcon, Radio, RadioGroup, Table } from "@asd14/ui"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import type { FC, ReactNode } from "react"

type GlyphSource = {
  what: string
  glyphs: ReactNode
  font: string
  why: string
}

// Each drawing glyph of the kit, the font that draws it, and the measure
// that picked the font, in pixels of the 8×16 cell
const GLYPH_SOURCES: readonly GlyphSource[] = [
  {
    what: "Text",
    glyphs: "Aa 01 [ ] ( )",
    font: "The text font",
    why: "JetBrains Mono, Fira Code or Monaspace Neon, picked in Settings",
  },
  {
    what: "Box drawing",
    glyphs: "─ │ ┌ ┼ ═ ║ ╔ ╬ ┈",
    font: "Cell Lines",
    why: "1px on the CSS lines. The text fonts smear `│` over 2 pixels and draw it up to 4px past the row",
  },
  {
    what: "Block elements",
    glyphs: "▀ ▄ █ ░ ▒ ▓",
    font: "Cell Lines",
    why: "Halves of 8 rows, shades in full pixels",
  },
  {
    what: "Triangles, arrows",
    glyphs: "▲ ▶ ▼ ◀ ← ↑ → ↓",
    font: "Cell Lines",
    why: "Full pixels, the tips on the CSS lines",
  },
  {
    what: "Shapes",
    glyphs: "◆ ◊ ○ • ♥",
    font: "Cell Lines",
    why: "Full pixels, the text fonts smear them",
  },
  {
    what: "Square",
    glyphs: "■",
    font: "The text font",
    why: "Gohu's is 4×6. The Checkbox mark draws its own 4×5, in SVG",
  },
  {
    what: "Dots, chevrons, minus",
    glyphs: "· … › ❯ −",
    font: "The text font",
    why: "Gohu's sit off center, and it lacks `❯`",
  },
  {
    what: "Checkbox mark",
    glyphs: <Checkbox defaultIsChecked={true}>Checked</Checkbox>,
    font: "SVG, Gohu's pixels",
    why: "Gohu's `[` `]` on rows 2 to 12 and a 4×5 `■` on rows 5 to 9, all centered on pixel 7.5. The text fonts center `[` `]` on 7.6 to 9.5, so the mark moved with the font",
  },
  {
    what: "Radio mark",
    // One option, picked, so `onChange` has nothing to change
    glyphs: (
      <RadioGroup label="Radio" value="picked" onChange={() => undefined}>
        <Radio value="picked">Picked</Radio>
      </RadioGroup>
    ),
    font: "SVG, Gohu's pixels",
    why: "Gohu's `(` `)` on rows 2 to 13 and its 4×4 `•` on rows 6 to 9, all centered on pixel 8. The text fonts center `(` `)` on 7.9 to 9.6",
  },
  {
    what: "Icon components",
    glyphs: <CheckIcon />,
    font: "SVG, Octicons 19.42.0",
    why: "16×16 paths, 2 columns by 1 row",
  },
  {
    what: "Code",
    glyphs: <code>│ const ─</code>,
    font: "The text font",
    why: "Cell Lines draws the lines, as in the UI",
  },
]

/**
 * A table of each drawing glyph of the kit, the font that draws it, and why.
 *
 * @example
 * <GlyphSourcesTable />
 */
const GlyphSourcesTable: FC = () => (
  <Table>
    <thead>
      <tr>
        <th>What</th>
        <th>Glyphs</th>
        <th>Font</th>
        <th>Why</th>
      </tr>
    </thead>
    <tbody>
      {GLYPH_SOURCES.map(({ what, glyphs, font, why }) => (
        <tr key={what}>
          <td>{what}</td>
          <td>{glyphs}</td>
          <td>
            <InlineCode text={font} />
          </td>
          <td>
            <InlineCode text={why} />
          </td>
        </tr>
      ))}
    </tbody>
  </Table>
)

export { GlyphSourcesTable }
