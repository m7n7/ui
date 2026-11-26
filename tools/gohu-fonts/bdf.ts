/**
 * Parse a BDF bitmap font: its header fields and its encoded glyphs.
 */

/**
 * Format a code point the way CSS writes it.
 *
 * @example
 * formatCodePoint(0xf0_5a)
 * // => "U+F05A"
 */
const formatCodePoint = (codePoint: number): string =>
  `U+${codePoint.toString(16).toUpperCase().padStart(4, "0")}`

/**
 * Parse the integers after a keyword at the start of a line into named fields.
 *
 * @throws {SyntaxError} When the line is missing or has too few integers
 * @example
 * parseFields("BBX 8 14 0 -3", "BBX", ["width", "height"])
 * // => { width: 8, height: 14 }
 */
const parseFields = <Name extends string>(
  text: string,
  keyword: string,
  names: readonly Name[]
): Record<Name, number> => {
  const values =
    new RegExp(`^${keyword} (.+)$`, "m")
      .exec(text)?.[1]
      ?.trim()
      .split(/\s+/)
      .map(Number) ?? []
  if (values.length < names.length || !values.every(Number.isInteger)) {
    throw new SyntaxError(`Expected ${names.length} integers after ${keyword}`)
  }
  return Object.fromEntries(
    names.map((name, index) => [name, values[index]])
  ) as Record<Name, number>
}

/**
 * Parse a hex row of a BDF bitmap into one flag per pixel, most significant
 * bit first.
 *
 * @throws {SyntaxError} When the row is not hex, or not padded to whole bytes
 * @example
 * parseBitmapRow("A0", 3)
 * // => [true, false, true]
 */
const parseBitmapRow = (hex: string, width: number): boolean[] => {
  if (!/^[\da-f]*$/i.test(hex) || hex.length !== Math.ceil(width / 8) * 2) {
    throw new SyntaxError(`Expected ${Math.ceil(width / 8)} hex bytes: ${hex}`)
  }
  return Array.from({ length: width }, (_, column) => {
    const start = Math.floor(column / 8) * 2
    const byte = Number.parseInt(hex.slice(start, start + 2), 16)
    return (byte & (0x80 >> (column % 8))) !== 0
  })
}

type BdfGlyph = {
  codePoint: number
  /** DWIDTH, in pixels */
  advance: number
  /**
   * BBX, in pixels: the size of the bitmap, and the offset of its bottom-left
   * corner from the origin
   */
  box: { width: number; height: number; x: number; y: number }
  /** BITMAP, top row first, `true` for a lit pixel */
  rows: boolean[][]
}

/**
 * Parse one glyph of a BDF font, from `STARTCHAR` to `ENDCHAR`.
 *
 * @throws {SyntaxError} When a field is missing, or the bitmap does not fit BBX
 */
const parseBdfGlyph = (text: string): BdfGlyph => {
  const { codePoint } = parseFields(text, "ENCODING", ["codePoint"])
  const { advance } = parseFields(text, "DWIDTH", ["advance"])
  const box = parseFields(text, "BBX", ["width", "height", "x", "y"])
  const hexRows =
    /^BITMAP\n(.*?)^ENDCHAR$/ms
      .exec(text)?.[1]
      ?.split("\n")
      .filter(row => row !== "") ?? []
  if (hexRows.length !== box.height) {
    throw new SyntaxError(
      `Expected ${box.height} rows in ENCODING ${codePoint}`
    )
  }
  return {
    codePoint,
    advance,
    box,
    rows: hexRows.map(hex => parseBitmapRow(hex, box.width)),
  }
}

type BdfFont = {
  pixelSize: number
  ascent: number
  descent: number
  glyphs: BdfGlyph[]
}

/**
 * Parse a BDF font: its pixel size, ascent, descent and encoded glyphs.
 *
 * @throws {SyntaxError} When a field is missing, or a bitmap is malformed
 */
const parseBdf = (text: string): BdfFont => {
  const [header = "", ...glyphs] = text.split(/^(?=STARTCHAR )/m)
  const { pixelSize } = parseFields(header, "PIXEL_SIZE", ["pixelSize"])
  const { ascent } = parseFields(header, "FONT_ASCENT", ["ascent"])
  const { descent } = parseFields(header, "FONT_DESCENT", ["descent"])
  return {
    pixelSize,
    ascent,
    descent,
    // ENCODING -1 marks a glyph without a code point
    glyphs: glyphs.map(parseBdfGlyph).filter(glyph => glyph.codePoint >= 0),
  }
}

/**
 * Get the glyph of a code point from a BDF font.
 *
 * @throws {RangeError} When the font lacks the code point
 */
const getBdfGlyph = (bdf: BdfFont, codePoint: number): BdfGlyph => {
  const glyph = bdf.glyphs.find(item => item.codePoint === codePoint)
  if (!glyph) {
    throw new RangeError(`The font lacks ${formatCodePoint(codePoint)}`)
  }
  return glyph
}

export { formatCodePoint, getBdfGlyph, parseBdf }
export type { BdfFont, BdfGlyph }
