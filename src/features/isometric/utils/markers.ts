import type { IsoSceneSettings } from "../settings.js"
import type { IsoCamera, IsoPlane } from "../types.js"

type Marker = {
  /** Where it stands on the plane, in cells */
  point: { u: number; v: number }
  /** Any CSS color */
  color: string
}

type MarkerSettings = Pick<
  IsoSceneSettings,
  | "hasOriginMarker"
  | "originMarkerColor"
  | "hasCameraMarker"
  | "cameraMarkerColor"
>

/**
 * Find the color of the origin marker: its own, or the first plane's grid
 * color.
 *
 * @example
 * toOriginMarkerColor({}, [{ id: "a", gridColor: "var(--asd14-dark3)" }])
 * // => "var(--asd14-dark3)"
 */
const toOriginMarkerColor = (
  { originMarkerColor }: Pick<IsoSceneSettings, "originMarkerColor">,
  planes: readonly { gridColor?: string }[]
): string | undefined => originMarkerColor ?? planes[0]?.gridColor

/**
 * Find the markers a scene draws: the origin's, then the camera's, each when
 * its setting is on.
 *
 * @example
 * findMarkers(ISO_SCENE_SETTINGS, planes, camera).map(marker => marker.point)
 * // => [{ u: 0, v: 0 }, { u: 1, v: 0 }]
 */
const findMarkers = (
  settings: MarkerSettings,
  planes: readonly IsoPlane[],
  camera: IsoCamera
): Marker[] => {
  const originColor = toOriginMarkerColor(settings, planes)

  return [
    ...(settings.hasOriginMarker && originColor !== undefined
      ? [{ point: { u: 0, v: 0 }, color: originColor }]
      : []),
    ...(settings.hasCameraMarker
      ? [
          {
            point: { u: camera.x, v: camera.y },
            color: settings.cameraMarkerColor,
          },
        ]
      : []),
  ]
}

export { findMarkers, toOriginMarkerColor }
export type { Marker }
