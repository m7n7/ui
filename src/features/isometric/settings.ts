/**
 * A plane's colors, as the settings change them. A color left out keeps the
 * plane's own, from `IsoPlane`
 */
type IsoPlaneSettings = {
  /** The `id` of the plane */
  id: string
  /** Any CSS color */
  gridColor?: string
  /** Any CSS color, of the plane's blocks */
  blockColor?: string
  /** Whether the blocks take `gridColor`, and leave out `blockColor` */
  isBlockColorSameAsGrid?: boolean
}

/** What the settings of a scene change */
type IsoSceneSettings = {
  /** The planes' colors. A plane left out keeps its own */
  planes: IsoPlaneSettings[]
  /** The zoom one notch of Shift + wheel adds or takes away */
  zoomStep: number
  /** The degrees Shift + drag turns by, and the steps a turn snaps to */
  angleStep: number
  /** Whether the camera eases onto the middle of its cell after a move */
  isCameraSnapped: boolean
  hasOriginMarker: boolean
  /** Any CSS color. Without it, the marker takes the first plane's `gridColor` */
  originMarkerColor?: string
  hasCameraMarker: boolean
  /** Any CSS color */
  cameraMarkerColor: string
  /** Any CSS color, of the selected block */
  selectionColor: string
}

/** The settings a scene starts with */
const ISO_SCENE_SETTINGS: IsoSceneSettings = {
  planes: [],
  zoomStep: 0.2,
  angleStep: 15,
  isCameraSnapped: true,
  hasOriginMarker: true,
  hasCameraMarker: true,
  cameraMarkerColor: "var(--asd14-dark-purple)",
  selectionColor: "var(--asd14-dark-yellow)",
}

export { ISO_SCENE_SETTINGS }
export type { IsoPlaneSettings, IsoSceneSettings }
