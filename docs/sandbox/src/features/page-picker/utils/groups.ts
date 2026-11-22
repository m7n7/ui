import type { RouteId } from "@self/utils/routes.ts"

/** The groups of the page picker, in order */
const GROUP_LABELS = [
  "Overview",
  "Foundations",
  "Containers",
  "Forms",
  "Content",
] as const

type GroupLabel = (typeof GROUP_LABELS)[number]

/**
 * The group of each page. A page in no group, or in two, fails the typecheck.
 * A group lists its pages in this order
 */
const PAGE_GROUP: Record<RouteId, GroupLabel> = {
  home: "Overview",
  grid: "Foundations",
  icons: "Foundations",
  prose: "Foundations",
  tokens: "Foundations",
  type: "Foundations",
  box: "Containers",
  dialog: "Containers",
  disclosure: "Containers",
  tabs: "Containers",
  gridBlock: "Containers",
  sidebar: "Containers",
  button: "Forms",
  checkbox: "Forms",
  colorSchemeSwitch: "Forms",
  combobox: "Forms",
  field: "Forms",
  input: "Forms",
  label: "Forms",
  passwordInput: "Forms",
  radio: "Forms",
  textarea: "Forms",
  triStateSwitch: "Forms",
  callout: "Content",
  codeBlock: "Content",
  heading: "Content",
  isoStack: "Content",
  table: "Content",
  tag: "Content",
  tree: "Content",
}

export { GROUP_LABELS, PAGE_GROUP }
export type { GroupLabel }
