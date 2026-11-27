/** The strings Link renders */
type LinkLabels = {
  /**
   * Names the icon after a text link that opens a new tab, for screen
   * readers
   */
  newTab: string
}

/** The English defaults of LinkLabels */
const LINK_LABELS: LinkLabels = {
  newTab: "Opens in a new tab",
}

export { LINK_LABELS }
export type { LinkLabels }
