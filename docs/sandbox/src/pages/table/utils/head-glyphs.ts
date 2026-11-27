import { GLYPHS } from "@asd14/ui/glyphs"

/**
 * The head of a table drawn in box glyphs: 2 columns, 8 and 6 cells wide, down
 * to the line between the head and the body.
 */
const HEAD_GLYPHS = [
  GLYPHS.lines.cornerTopLeft +
    GLYPHS.lines.horizontal.repeat(8) +
    GLYPHS.lines.teeDown +
    GLYPHS.lines.horizontal.repeat(6) +
    GLYPHS.lines.cornerTopRight,
  [
    GLYPHS.lines.vertical,
    "token ",
    GLYPHS.lines.vertical,
    "size",
    GLYPHS.lines.vertical,
  ].join(" "),
  GLYPHS.lines.teeRight +
    GLYPHS.lines.horizontal.repeat(8) +
    GLYPHS.lines.cross +
    GLYPHS.lines.horizontal.repeat(6) +
    GLYPHS.lines.teeLeft,
].join("\n")

export { HEAD_GLYPHS }
