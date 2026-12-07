/** The strings IsoWorkspace renders */
type IsoWorkspaceLabels = {
  /** The status line's segment of the mode */
  mode: string
  /** The mode segment's tooltip, before the other mode, eg. "Switch to" EDIT */
  switchTo: string
  /** The status line's segment of the plane in view */
  plane: string
  /** The status line's segments of the camera */
  angle: string
  cell: string
  /** The status line's mode segment in normal mode, and the key bar's name of `Esc` */
  normal: string
  /** The status line's mode segment in edit mode, and the key bar's name of `e` */
  edit: string
  /** The status line's button that takes the camera home, and the key bar's name of `0` */
  home: string
  /** The key bar's name of `x` */
  delete: string
  /** The key bar's name of `Esc` in normal mode, with a block selected */
  clearSelection: string
  /** The status line's button that opens the settings, and the drawer's title */
  settings: string
  /** The status line's button of the overlay with the camera's numbers */
  debug: string
  /** The status line's button of the panel with the keys, and the key bar's name of `?` */
  help: string
  /** The drawer's button that closes the settings, and the key bar's name of `Esc` in the drawer and the panel */
  close: string
  /** The settings section of a plane's colors */
  colors: string
  gridColor: string
  blockColor: string
  /** The switch that gives the blocks the grid's color */
  sameAsGrid: string
  /** The settings section of the selected block */
  selection: string
  selectionColor: string
  /** The settings section of the markers */
  markers: string
  originMarker: string
  cameraMarker: string
  /** The settings section of the camera */
  camera: string
  snapCamera: string
  zoomStep: string
  /** The setting of the degrees Shift + drag turns by */
  angleStep: string
  /** The help's line of each key */
  keyEdit: string
  keyNormal: string
  keyDelete: string
  keyHome: string
  keyZoom: string
  keyTurn: string
  keyMove: string
  keyHelp: string
  /** The help's name of each gesture */
  gestureZoom: string
  gestureTurn: string
  gestureMove: string
}

/** The English defaults of IsoWorkspaceLabels */
const ISO_WORKSPACE_LABELS: IsoWorkspaceLabels = {
  mode: "Mode",
  switchTo: "Switch to",
  plane: "Plane",
  angle: "Angle",
  cell: "Camera cell",
  normal: "Normal",
  edit: "Edit",
  home: "Home",
  delete: "Delete",
  clearSelection: "Clear selection",
  settings: "Settings",
  debug: "Debug",
  help: "Keys",
  close: "Close",
  colors: "Colors",
  gridColor: "Grid",
  blockColor: "Blocks",
  sameAsGrid: "Same as the grid",
  selection: "Selection",
  selectionColor: "Color",
  markers: "Markers",
  originMarker: "Origin",
  cameraMarker: "Camera",
  camera: "Camera",
  snapCamera: "Snap to cells",
  zoomStep: "Zoom step",
  angleStep: "Turn step",
  keyEdit: "Edit mode",
  keyNormal: "Normal mode",
  keyDelete:
    "Delete the block under the pointer, in edit mode, as a click does",
  keyHome: "Take the camera home",
  keyZoom: "Zoom",
  keyTurn: "Turn, by the turn step with Shift",
  keyMove: "Move the camera",
  keyHelp: "These keys",
  gestureZoom: "Shift + wheel",
  gestureTurn: "drag",
  gestureMove: "middle drag",
}

export { ISO_WORKSPACE_LABELS }
export type { IsoWorkspaceLabels }
