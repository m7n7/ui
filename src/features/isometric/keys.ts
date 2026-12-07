import type { IsoWorkspaceLabels } from "./labels.js"

type IsoKey = {
  /** The key as a shortcut names it, eg. `Escape`. `formatKey` shows it, eg. `Esc` */
  binding: string
  /** Its short name, in the key bar and a tooltip, eg. "Edit" */
  name: keyof IsoWorkspaceLabels
  /** What it does, in the keys panel */
  label: keyof IsoWorkspaceLabels
}

/** The keys of a scene, while its layer is active */
const ISO_KEYS = {
  edit: { binding: "e", name: "edit", label: "keyEdit" },
  normal: { binding: "Escape", name: "normal", label: "keyNormal" },
  delete: { binding: "x", name: "delete", label: "keyDelete" },
  home: { binding: "0", name: "home", label: "keyHome" },
  help: { binding: "?", name: "help", label: "keyHelp" },
} as const satisfies Record<string, IsoKey>

/** The gestures of a scene: the label of the gesture, and of what it does */
const ISO_GESTURES: {
  gesture: keyof IsoWorkspaceLabels
  label: keyof IsoWorkspaceLabels
}[] = [
  { gesture: "gestureZoom", label: "keyZoom" },
  { gesture: "gestureTurn", label: "keyTurn" },
  { gesture: "gestureMove", label: "keyMove" },
]

export { ISO_GESTURES, ISO_KEYS }
export type { IsoKey }
