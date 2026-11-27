/** The strings CopyButton renders */
type CopyButtonLabels = {
  /** Names the button, for screen readers */
  copy: string
  /** Names the button after a copy, for screen readers */
  copied: string
}

/** The English defaults of CopyButtonLabels */
const COPY_BUTTON_LABELS: CopyButtonLabels = {
  copy: "Copy",
  copied: "Copied",
}

export { COPY_BUTTON_LABELS }
export type { CopyButtonLabels }
