/**
 * Single lines for borders and dividers
 */
const LINES = {
  horizontal: "─",
  vertical: "│",
  cross: "┼",

  // Corners
  cornerTopLeft: "┌",
  cornerTopRight: "┐",
  cornerBottomLeft: "└",
  cornerBottomRight: "┘",

  // T-junctions
  teeDown: "┬",
  teeUp: "┴",
  teeRight: "├",
  teeLeft: "┤",
} as const

export { LINES }
