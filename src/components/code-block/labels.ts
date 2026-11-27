/** The strings CodeBlock writes on its own */
type CodeBlockLabels = {
  /** Names the copy button, for screen readers */
  copy: string
  /** Names the copy button after a copy, for screen readers */
  copied: string
}

/** The English defaults of CodeBlockLabels */
const CODE_BLOCK_LABELS: CodeBlockLabels = {
  copy: "Copy",
  copied: "Copied",
}

export { CODE_BLOCK_LABELS }
export type { CodeBlockLabels }
