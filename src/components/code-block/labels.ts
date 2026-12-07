/** The strings CodeBlock renders */
type CodeBlockLabels = {
  /** Names the copy button, for screen readers */
  copy: string
  /** Names the copy button after a copy, for screen readers */
  copied: string
  /** The button that shows the lines past `maxLines`, by how many it hides */
  expand: (lineCount: number) => string
}

/** The English defaults of CodeBlockLabels */
const CODE_BLOCK_LABELS: CodeBlockLabels = {
  copy: "Copy",
  copied: "Copied",
  expand: lineCount =>
    `Expand ${String(lineCount)} more ${lineCount === 1 ? "line" : "lines"}`,
}

export { CODE_BLOCK_LABELS }
export type { CodeBlockLabels }
