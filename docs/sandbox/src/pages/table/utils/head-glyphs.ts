import { glyphs } from "@asd14/ui/glyphs"

/**
 * The head of a table drawn in box glyphs: 2 columns, 8 and 6 cells wide, down
 * to the line between the head and the body.
 */
const HEAD_GLYPHS = [
  glyphs.lines.cornerTopLeft +
    glyphs.lines.horizontal.repeat(8) +
    glyphs.lines.teeDown +
    glyphs.lines.horizontal.repeat(6) +
    glyphs.lines.cornerTopRight,
  [
    glyphs.lines.vertical,
    "token ",
    glyphs.lines.vertical,
    "size",
    glyphs.lines.vertical,
  ].join(" "),
  glyphs.lines.teeRight +
    glyphs.lines.horizontal.repeat(8) +
    glyphs.lines.cross +
    glyphs.lines.horizontal.repeat(6) +
    glyphs.lines.teeLeft,
].join("\n")

export { HEAD_GLYPHS }
