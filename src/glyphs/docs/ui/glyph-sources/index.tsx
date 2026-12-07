import { Checkbox, CheckIcon, Radio, RadioGroup, Table } from "@asd14/ui"
import { useState } from "react"
import type { FC, ReactNode } from "react"

type GlyphSource = {
  what: string
  glyphs: ReactNode
  font: ReactNode
  why: ReactNode
}

/** A checked Checkbox, to show its mark */
const CheckboxMark: FC = () => {
  const [isChecked, setIsChecked] = useState(true)

  return (
    <Checkbox isChecked={isChecked} onChange={setIsChecked}>
      Checked
    </Checkbox>
  )
}

/** A RadioGroup with its one option picked, to show its mark */
const RadioMark: FC = () => {
  const [value, setValue] = useState("picked")

  return (
    <RadioGroup label="Radio" value={value} onChange={setValue}>
      <Radio value="picked">Picked</Radio>
    </RadioGroup>
  )
}

// Each drawing glyph of the kit, the font that draws it, and the measure
// that picked the font, in pixels of the 8×16 cell
const GLYPH_SOURCES: readonly GlyphSource[] = [
  {
    what: "Text",
    glyphs: "Aa 01 [ ] ( )",
    font: "The text font",
    why: "JetBrains Mono, Fira Code or Gohu, picked in Settings",
  },
  {
    what: "Box drawing",
    glyphs: "─ │ ┌ ┼ ═ ║ ╔ ╬ ┈",
    font: "Cell Lines",
    why: (
      <>
        1px on the CSS lines. The text fonts smear <code>│</code> over 2 pixels
        and draw it up to 4px past the row
      </>
    ),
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
    what: "Dots, chevrons, minus",
    glyphs: "· … › ❯ −",
    font: "The text font",
    why: (
      <>
        Gohu&apos;s sit off center, and it lacks <code>❯</code>
      </>
    ),
  },
  {
    what: "Checkbox mark",
    glyphs: <CheckboxMark />,
    font: "The text font, without Cell Lines",
    why: (
      <>
        JetBrains Mono and Fira Code draw <code>[</code> <code>■</code>{" "}
        <code>]</code> heavier than Gohu, centered on the row
      </>
    ),
  },
  {
    what: "Radio mark",
    glyphs: <RadioMark />,
    font: "The text font, without Cell Lines",
    why: (
      <>
        JetBrains Mono and Fira Code draw <code>(</code> <code>•</code>{" "}
        <code>)</code> heavier than Gohu, centered on the row
      </>
    ),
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
          <td>{font}</td>
          <td>{why}</td>
        </tr>
      ))}
    </tbody>
  </Table>
)

export { GlyphSourcesTable }
