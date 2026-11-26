/**
 * Single lines for borders and dividers
 */
const lines = {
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

export { lines }
