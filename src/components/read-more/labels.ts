/** The strings ReadMore writes on its own */
type ReadMoreLabels = {
  /** The toggle while the content is cut */
  more: string
  /** The toggle while the content shows in full */
  less: string
}

/** The English defaults of ReadMoreLabels */
const READ_MORE_LABELS: ReadMoreLabels = {
  more: "See more",
  less: "See less",
}

export { READ_MORE_LABELS }
export type { ReadMoreLabels }
