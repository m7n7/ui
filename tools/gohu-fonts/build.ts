/**
 * Build the web fonts of `src/design-system/2_tokens/fonts/` that trace the
 * Gohu bitmap font, one square per lit pixel, on the 8×16px cell:
 *
 * - Cell Lines: the line, block, shape and braille glyphs
 * - Gohu, regular and bold: every glyph, a code font
 *
 * Run it with `npm run build:gohu-fonts`.
 */

import { readFile, writeFile } from "node:fs/promises"
import path from "node:path"

import { Font, Glyph } from "opentype.js/dist/opentype.mjs"
import wawoff2 from "wawoff2"

import { formatCodePoint, getBdfGlyph, parseBdf } from "./bdf.ts"
import type { BdfFont, BdfGlyph } from "./bdf.ts"
import { getWrapped, toOutline } from "./outline.ts"
import { toFixedTimeSfnt, toNotdefGlyph, toPolygonPath } from "./sfnt.ts"

// The text fonts draw at 8px / 0.6 = 13.333px. An em of 2000 units puts one
// pixel on 150 units at that size, so every edge sits on a whole pixel.
// Other ems that do so, eg. 1000, 1600, 2400 or 3000 units, render the 1px
// lines 1% to 3% into the next pixel in Chromium and Firefox. 2000 renders
// them on whole pixels in both, at 13.333px and at 26.667px
const UNITS_PER_EM = 2000
const UNITS_PER_PIXEL = 150
// The rows of the cell, and the row the text baseline sits on, counted from
// the top. fonts.css gives each text font 13px of ascent and 3px of descent
const CELL_ROWS = 16
const BASELINE_ROW = 13
const SPACE = 0x20
// The shapes Gohu draws in full pixels, where the text fonts smear them:
// • ← ↑ → ↓ ▲ ▶ ▼ ◀ ◆ ◊ ○ ♥
const SHAPES = [
  0x20_22, 0x21_90, 0x21_91, 0x21_92, 0x21_93, 0x25_b2, 0x25_b6, 0x25_bc,
  0x25_c0, 0x25_c6, 0x25_ca, 0x25_cb, 0x26_65,
]
// Braille, which Gohu lacks. Bit N of the offset from U+2800 lights dot
// N + 1: its column and row on a grid of 2 by 4 dots
const BRAILLE_START = 0x28_00
// The braille glyphs Spinner's `dots-2` turns through: ⡿ ⢿ ⣟ ⣯ ⣷ ⣻ ⣽ ⣾
const BRAILLE = [
  0x28_7f, 0x28_bf, 0x28_df, 0x28_ef, 0x28_f7, 0x28_fb, 0x28_fd, 0x28_fe,
]
const BRAILLE_DOTS = [
  [0, 0],
  [0, 1],
  [0, 2],
  [1, 0],
  [1, 1],
  [1, 2],
  [0, 3],
  [1, 3],
] as const
const FULL_BLOCK = 0x25_88
// The cell's row and column that `─` and `│` draw on, once the line glyphs
// fill the cell's 16 rows
const LINE_ROW = 7
const LINE_COLUMN = 3
/**
 * Check whether a pixel of a cell falls on a rounded corner: the line from
 * the corner to the cell's right or left edge, and the one to its bottom or
 * top edge, each 2 pixels short of the corner, and the diagonal pixel that
 * joins them.
 *
 * @example
 * isOnArc(4, 8, { right: true, down: true }) // => true, the joint of `╭`
 */
const isOnArc = (
  x: number,
  y: number,
  { right, down }: { right: boolean; down: boolean }
): boolean => {
  const across = right ? x - LINE_COLUMN : LINE_COLUMN - x
  const along = down ? y - LINE_ROW : LINE_ROW - y

  return (
    (y === LINE_ROW && across >= 2) ||
    (x === LINE_COLUMN && along >= 2) ||
    (across === 1 && along === 1)
  )
}

// The line glyphs the build draws itself, by the pixels each lights:
// - `┈` and `┊`: Gohu draws them as dots and dashes, from the "quadruple
//   dash" of their names. Cell Lines draws both as dots on every odd pixel,
//   so each meets the line's own pixel, eg. the corner of `┌`
// - `╭`, `╮`, `╰` and `╯`: Gohu lacks them. Each turns as `┌`, `┐`, `└` and
//   `┘` do, through a diagonal pixel, see isOnArc
const DRAWN_LINES = new Map<number, (x: number, y: number) => boolean>([
  [0x25_08, (x, y) => y === LINE_ROW && x % 2 === 1],
  [0x25_0a, (x, y) => x === LINE_COLUMN && y % 2 === 1],
  [0x25_6d, (x, y) => isOnArc(x, y, { right: true, down: true })],
  [0x25_6e, (x, y) => isOnArc(x, y, { right: false, down: true })],
  [0x25_6f, (x, y) => isOnArc(x, y, { right: false, down: false })],
  [0x25_70, (x, y) => isOnArc(x, y, { right: true, down: false })],
])
const GOHU_URL = "https://github.com/hchargois/gohufont"
const FONTS_DIR = path.join(
  import.meta.dirname,
  "../../src/design-system/2_tokens/fonts"
)
// The created and modified time of the font, so a rebuild writes the same
// bytes
const FONT_TIME = Date.parse("2026-11-19T12:00:00Z")

/**
 * Format the glyph name of a code point, as the Adobe Glyph List names it.
 *
 * @example
 * formatGlyphName(0x41)
 * // => "uni0041"
 */
const formatGlyphName = (codePoint: number): string => {
  const hex = formatCodePoint(codePoint).slice(2)
  return codePoint > 0xff_ff ? `u${hex}` : `uni${hex}`
}

/**
 * Check whether a code point is a box drawing or block element character,
 * U+2500 to U+259F.
 */
const isBoxOrBlock = (codePoint: number): boolean =>
  codePoint >= 0x25_00 && codePoint <= 0x25_9f

/**
 * Find the smallest vertical period of a bitmap that repeats at least twice,
 * eg. 2 for a checkered shade.
 */
const findRowPeriod = (rows: boolean[][]): number | undefined => {
  const keys = rows.map(row => row.map(isLit => (isLit ? "#" : ".")).join(""))
  return Array.from(
    { length: Math.floor(keys.length / 2) },
    (_, index) => index + 1
  ).find(period =>
    keys.every(
      (key, index) =>
        index + period >= keys.length || key === keys[index + period]
    )
  )
}

/**
 * Extend a glyph by one pixel row above and one below, so a box drawing or
 * block glyph fills a line 2 pixels taller than the font, eg. 16px at 14px,
 * and joins the glyphs of the lines above and below. The new rows continue the
 * vertical period of the glyph. Without one they copy its edge rows: `│` grows
 * both ways, `┌` only down, and `─` not at all.
 */
const toLineFilledGlyph = (glyph: BdfGlyph): BdfGlyph => {
  const period = findRowPeriod(glyph.rows) ?? 1
  return {
    ...glyph,
    box: { ...glyph.box, height: glyph.box.height + 2, y: glyph.box.y - 1 },
    rows: [
      getWrapped(glyph.rows, period - 1),
      ...glyph.rows,
      getWrapped(glyph.rows, -period),
    ],
  }
}

/**
 * Measure how many pixels to raise the glyphs of a BDF font, so its baseline
 * meets the text baseline. The BDF line, eg. 14px, centers in the cell, and
 * its baseline sits `ascent` pixels below its top.
 *
 * @example
 * measureBaselineShift({ pixelSize: 14, ascent: 11, descent: 3, glyphs: [] })
 * // => 1
 */
const measureBaselineShift = (bdf: BdfFont): number =>
  BASELINE_ROW - ((CELL_ROWS - bdf.pixelSize) / 2 + bdf.ascent)

/**
 * Convert the line of the cell into the vertical fields of a font, in font
 * units. opentype.js copies the ascender and descender into `hhea` and the
 * typo fields of `OS/2`. The Windows ascent and descent take the larger of
 * the line and the ink of the glyphs, since Windows GDI clips the ink outside
 * them.
 */
const toVerticalFields = (glyphs: Glyph[]) => {
  const ascender = BASELINE_ROW * UNITS_PER_PIXEL
  const descender = -(CELL_ROWS - BASELINE_ROW) * UNITS_PER_PIXEL
  const bounds = glyphs.map(glyph => glyph.getMetrics())
  return {
    unitsPerEm: UNITS_PER_EM,
    ascender,
    descender,
    tables: {
      os2: {
        usWinAscent: Math.max(ascender, ...bounds.map(bound => bound.yMax)),
        usWinDescent: Math.max(-descender, ...bounds.map(bound => -bound.yMin)),
      },
    },
  }
}

/**
 * Convert a BDF glyph into an outline glyph, one square per lit pixel, raised
 * by `shift` pixels.
 */
const toOutlineGlyph = (glyph: BdfGlyph, { shift }: { shift: number }): Glyph =>
  new Glyph({
    name: formatGlyphName(glyph.codePoint),
    unicode: glyph.codePoint,
    advanceWidth: glyph.advance * UNITS_PER_PIXEL,
    path: toPolygonPath(
      toOutline(glyph.rows).map(contour =>
        contour.map(point => ({
          x: (glyph.box.x + point.x) * UNITS_PER_PIXEL,
          y: (glyph.box.y + point.y + shift) * UNITS_PER_PIXEL,
        }))
      )
    ),
  })

/**
 * Check whether a pixel of a cell, as a column or a row, falls in a dot: the
 * 2 middle pixels of each step of 4, so the dots of the next cell stay 2
 * pixels apart
 */
const isInDot = (pixel: number): boolean => pixel % 4 === 1 || pixel % 4 === 2

/**
 * Draw a braille glyph on `box`, the cell's 8 columns and 16 rows: dots of 2
 * by 2 pixels, 4 pixels apart.
 *
 * @example
 * toBrailleGlyph(0x28_01, { box }) // => "⠁", the top left dot
 */
const toBrailleGlyph = (
  codePoint: number,
  { box }: { box: BdfGlyph["box"] }
): BdfGlyph => {
  const offset = codePoint - BRAILLE_START
  const litDots = BRAILLE_DOTS.filter(
    (_, bit) => Math.floor(offset / 2 ** bit) % 2 === 1
  )

  return {
    codePoint,
    advance: box.width,
    box,
    rows: Array.from({ length: box.height }, (_, y) =>
      Array.from(
        { length: box.width },
        (_, x) =>
          isInDot(x) &&
          isInDot(y) &&
          litDots.some(
            ([column, row]) =>
              column === Math.floor(x / 4) && row === Math.floor(y / 4)
          )
      )
    ),
  }
}

/**
 * Draw a glyph on `box`, the cell's 8 columns and 16 rows, lighting the
 * pixels `isLit` picks.
 *
 * @example
 * toDrawnGlyph(0x25_08, { box, isLit: (x, y) => y === 7 }) // => a line on row 7
 */
const toDrawnGlyph = (
  codePoint: number,
  {
    box,
    isLit,
  }: { box: BdfGlyph["box"]; isLit: (x: number, y: number) => boolean }
): BdfGlyph => ({
  codePoint,
  advance: box.width,
  box,
  rows: Array.from({ length: box.height }, (_, y) =>
    Array.from({ length: box.width }, (_, x) => isLit(x, y))
  ),
})

/**
 * Pick the glyphs of Cell Lines from a BDF font: the box drawing and block
 * glyphs it has, filled to the cell's rows, the line glyphs of DRAWN_LINES,
 * every shape, and the braille glyphs of Spinner, all drawn on the cell of
 * `█`.
 *
 * @throws {RangeError} When the font lacks a shape, or `█`
 */
const pickCellLinesGlyphs = (bdf: BdfFont): BdfGlyph[] => {
  const cell = toLineFilledGlyph(getBdfGlyph(bdf, FULL_BLOCK)).box

  return [
    ...bdf.glyphs
      .filter(
        glyph =>
          isBoxOrBlock(glyph.codePoint) && !DRAWN_LINES.has(glyph.codePoint)
      )
      .map(glyph => toLineFilledGlyph(glyph)),
    ...[...DRAWN_LINES].map(([codePoint, isLit]) =>
      toDrawnGlyph(codePoint, { box: cell, isLit })
    ),
    ...SHAPES.map(codePoint => getBdfGlyph(bdf, codePoint)),
    ...BRAILLE.map(codePoint => toBrailleGlyph(codePoint, { box: cell })),
  ]
}

/**
 * Pick every glyph of a BDF font, with the box drawing and block glyphs filled
 * to the cell's rows, as Cell Lines draws them.
 */
const pickGohuGlyphs = (bdf: BdfFont): BdfGlyph[] =>
  bdf.glyphs.map(glyph =>
    isBoxOrBlock(glyph.codePoint) ? toLineFilledGlyph(glyph) : glyph
  )

/**
 * Convert glyphs of a Gohu BDF font into an outline font, on the pixels of
 * the cell.
 */
const toOutlineFont = (
  bdf: BdfFont,
  {
    glyphs,
    familyName,
    styleName,
    weightClass,
    license,
  }: {
    glyphs: BdfGlyph[]
    familyName: string
    styleName: string
    weightClass: number
    license: string
  }
): Font => {
  const shift = measureBaselineShift(bdf)
  const outlineGlyphs = [
    toNotdefGlyph(getBdfGlyph(bdf, SPACE).advance * UNITS_PER_PIXEL),
    ...glyphs
      .toSorted((a, b) => a.codePoint - b.codePoint)
      .map(glyph => toOutlineGlyph(glyph, { shift })),
  ]
  return new Font({
    familyName,
    styleName,
    weightClass,
    ...toVerticalFields(outlineGlyphs),
    license,
    licenseURL: GOHU_URL,
    glyphs: outlineGlyphs,
  })
}

type WrittenFont = {
  fileName: string
  font: Font
  byteLength: number
}

/**
 * Write a font into `src/design-system/2_tokens/fonts/` as WOFF2.
 *
 * @returns The font it wrote
 */
const writeFont = async (
  font: Font,
  { fileName }: { fileName: string }
): Promise<WrittenFont> => {
  const woff2 = await wawoff2.compress(
    toFixedTimeSfnt(new Uint8Array(font.toArrayBuffer()), FONT_TIME)
  )
  await writeFile(path.join(FONTS_DIR, fileName), woff2)

  return { fileName, font, byteLength: woff2.byteLength }
}

/**
 * Write Cell Lines, Gohu Regular and Gohu Bold.
 *
 * @returns The fonts it wrote
 */
const writeFonts = async (): Promise<WrittenFont[]> => {
  const [regularText, boldText, license] = await Promise.all([
    // The BDF files come from hchargois/gohufont master at commit e7f4d2c,
    // "fixed heights for ЪЫЬЮЯ", which is newer than its latest release, 2.1
    readFile(path.join(import.meta.dirname, "gohufont-uni-14.bdf"), "utf8"),
    readFile(path.join(import.meta.dirname, "gohufont-uni-14b.bdf"), "utf8"),
    readFile(path.join(FONTS_DIR, "GOHUFONT-LICENSE.txt"), "utf8"),
  ])
  const regular = parseBdf(regularText)
  const bold = parseBdf(boldText)

  const fonts: [Font, string][] = [
    [
      toOutlineFont(regular, {
        glyphs: pickCellLinesGlyphs(regular),
        familyName: "Cell Lines",
        styleName: "Regular",
        weightClass: 400,
        license,
      }),
      "CellLines-Regular.woff2",
    ],
    [
      toOutlineFont(regular, {
        glyphs: pickGohuGlyphs(regular),
        familyName: "Gohu",
        styleName: "Regular",
        weightClass: 400,
        license,
      }),
      "Gohu-Regular.woff2",
    ],
    [
      toOutlineFont(bold, {
        glyphs: pickGohuGlyphs(bold),
        familyName: "Gohu",
        styleName: "Bold",
        weightClass: 700,
        license,
      }),
      "Gohu-Bold.woff2",
    ],
  ]

  // wawoff2 compresses one font at a time: two calls at once write a broken
  // file
  const written: WrittenFont[] = []
  for (const [font, fileName] of fonts) {
    written.push(await writeFont(font, { fileName }))
  }
  return written
}

/**
 * Format the metrics of the written font, and the box drawing and block code
 * points it lacks, which fall back to the text font.
 */
const formatReport = ({ fileName, font, byteLength }: WrittenFont): string => {
  const glyphs = Array.from({ length: font.glyphs.length }, (_, index) =>
    font.glyphs.get(index)
  )
  const codePoints = new Set(glyphs.map(glyph => glyph.unicode))
  const lacks = Array.from(
    { length: 0x25_a0 - 0x25_00 },
    (_, index) => 0x25_00 + index
  ).filter(codePoint => !codePoints.has(codePoint))
  return [
    fileName,
    `  unitsPerEm     ${font.unitsPerEm}`,
    `  advances       ${[...new Set(glyphs.map(glyph => glyph.advanceWidth))].join(", ")}`,
    `  ascender       ${font.ascender}`,
    `  descender      ${font.descender}`,
    `  glyphs         ${font.glyphs.length}`,
    `  bytes          ${byteLength}`,
    `  lacks          ${lacks.map(codePoint => formatCodePoint(codePoint)).join(" ")}`,
  ].join("\n")
}

console.log((await writeFonts()).map(font => formatReport(font)).join("\n\n"))
