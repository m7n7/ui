const ROUTES = {
  home: "/",
  grid: "/grid",
  icons: "/icons",
  prose: "/prose",
  tokens: "/tokens",
  type: "/type",
  box: "/box",
  dialog: "/dialog",
  disclosure: "/disclosure",
  tabs: "/tabs",
  gridBlock: "/grid-block",
  sidebar: "/sidebar",
  button: "/button",
  checkbox: "/checkbox",
  colorSchemeSwitch: "/color-scheme-switch",
  combobox: "/combobox",
  field: "/field",
  input: "/input",
  label: "/label",
  passwordInput: "/password-input",
  radio: "/radio",
  textarea: "/textarea",
  triStateSwitch: "/tri-state-switch",
  callout: "/callout",
  codeBlock: "/code-block",
  heading: "/heading",
  isoStack: "/iso-stack",
  table: "/table",
  tag: "/tag",
  tree: "/tree",
} as const

/** The id of a route, eg. `"box"` for `/box` */
type RouteId = keyof typeof ROUTES

/**
 * Check that a string is a route id, eg. a key read from an object.
 *
 * @example
 * isRouteId("box")
 * // => true
 */
const isRouteId = (value: string): value is RouteId =>
  Object.hasOwn(ROUTES, value)

export { ROUTES, isRouteId }
export type { RouteId }
