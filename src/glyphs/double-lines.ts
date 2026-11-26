/**
 * Double lines for emphasis
 */
const doubleLines = {
  horizontal: "═",
  vertical: "║",
  cross: "╬",

  // Corners
  cornerTopLeft: "╔",
  cornerTopRight: "╗",
  cornerBottomLeft: "╚",
  cornerBottomRight: "╝",

  // T-junctions
  teeDown: "╦",
  teeUp: "╩",
  teeRight: "╠",
  teeLeft: "╣",
} as const

export { doubleLines }
