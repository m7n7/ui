import { icons } from "@asd14/ui/icons"

/**
 * The head of a table drawn in box glyphs: 2 columns, 8 and 6 cells wide, down
 * to the line between the head and the body.
 */
const HEAD_GLYPHS = [
  icons.lines.cornerTopLeft +
    icons.lines.horizontal.repeat(8) +
    icons.lines.teeDown +
    icons.lines.horizontal.repeat(6) +
    icons.lines.cornerTopRight,
  [
    icons.lines.vertical,
    "token ",
    icons.lines.vertical,
    "size",
    icons.lines.vertical,
  ].join(" "),
  icons.lines.teeRight +
    icons.lines.horizontal.repeat(8) +
    icons.lines.cross +
    icons.lines.horizontal.repeat(6) +
    icons.lines.teeLeft,
].join("\n")

export { HEAD_GLYPHS }
