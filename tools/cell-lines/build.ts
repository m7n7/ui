/**
 * Build Cell Lines, the web font of `src/design-system/2_tokens/fonts/` that draws the
 * line, block and shape glyphs on the 8×16px cell. It traces the glyphs of
 * the Gohu bitmap font, one square per lit pixel.
 *
 * Run it with `npm run build:cell-lines`.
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
 * Pick the glyphs of Cell Lines from a BDF font: the box drawing and block
 * glyphs it has, filled to the cell's rows, and every shape.
 *
 * @throws {RangeError} When the font lacks a shape
 */
const pickCellLinesGlyphs = (bdf: BdfFont): BdfGlyph[] => [
  ...bdf.glyphs
    .filter(glyph => isBoxOrBlock(glyph.codePoint))
    .map(glyph => toLineFilledGlyph(glyph)),
  ...SHAPES.map(codePoint => getBdfGlyph(bdf, codePoint)),
]

/**
 * Convert the Gohu BDF font into Cell Lines, an outline font of its line,
 * block and shape glyphs, on the pixels of the cell.
 */
const toCellLinesFont = (
  bdf: BdfFont,
  { license }: { license: string }
): Font => {
  const shift = measureBaselineShift(bdf)
  const glyphs = [
    toNotdefGlyph(getBdfGlyph(bdf, SPACE).advance * UNITS_PER_PIXEL),
    ...pickCellLinesGlyphs(bdf)
      .toSorted((a, b) => a.codePoint - b.codePoint)
      .map(glyph => toOutlineGlyph(glyph, { shift })),
  ]
  return new Font({
    familyName: "Cell Lines",
    styleName: "Regular",
    weightClass: 400,
    ...toVerticalFields(glyphs),
    license,
    licenseURL: GOHU_URL,
    glyphs,
  })
}

type WrittenFont = {
  fileName: string
  font: Font
  byteLength: number
}

/**
 * Write Cell Lines into `src/design-system/2_tokens/fonts/`.
 *
 * @returns The font it wrote
 */
const writeFont = async (): Promise<WrittenFont> => {
  const [gohuText, gohuLicense] = await Promise.all([
    // The BDF file comes from hchargois/gohufont master at commit e7f4d2c,
    // "fixed heights for ЪЫЬЮЯ", which is newer than its latest release, 2.1
    readFile(path.join(import.meta.dirname, "gohufont-uni-14.bdf"), "utf8"),
    readFile(path.join(FONTS_DIR, "GOHUFONT-LICENSE.txt"), "utf8"),
  ])

  const fileName = "CellLines-Regular.woff2"
  const font = toCellLinesFont(parseBdf(gohuText), { license: gohuLicense })
  const woff2 = await wawoff2.compress(
    toFixedTimeSfnt(new Uint8Array(font.toArrayBuffer()), FONT_TIME)
  )
  await writeFile(path.join(FONTS_DIR, fileName), woff2)

  return { fileName, font, byteLength: woff2.byteLength }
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

console.log(formatReport(await writeFont()))
