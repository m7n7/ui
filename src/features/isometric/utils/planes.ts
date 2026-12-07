import type { IsoPlaneSettings } from "../settings.js"
import type { IsoPlane } from "../types.js"

/**
 * Merge each plane's own colors with its settings, into every plane's full
 * colors, eg. for the settings form to show.
 *
 * @example
 * mergePlaneSettings([{ id: "a", gridColor: "gray" }], [{ id: "a", blockColor: "red" }])
 * // => [{ id: "a", gridColor: "gray", blockColor: "red", isBlockColorSameAsGrid: false }]
 */
const mergePlaneSettings = (
  planes: readonly IsoPlane[],
  settings: readonly IsoPlaneSettings[]
): Required<IsoPlaneSettings>[] =>
  planes.map(plane => {
    const own = settings.find(entry => entry.id === plane.id)
    const gridColor = own?.gridColor ?? plane.gridColor
    const blockColor = own?.blockColor ?? plane.blockColor

    return {
      id: plane.id,
      gridColor,
      blockColor: blockColor ?? gridColor,
      isBlockColorSameAsGrid:
        own?.isBlockColorSameAsGrid ??
        (own?.blockColor === undefined && plane.blockColor === undefined),
    }
  })

/**
 * Apply the settings' colors to the planes the scene draws. A plane whose
 * blocks take the grid's color has no `blockColor`.
 *
 * @example
 * toScenePlanes([{ id: "a", gridColor: "gray" }], [{ id: "a", gridColor: "blue" }])
 * // => [{ id: "a", gridColor: "blue", blockColor: undefined }]
 */
const toScenePlanes = (
  planes: readonly IsoPlane[],
  settings: readonly IsoPlaneSettings[]
): IsoPlane[] => {
  const merged = mergePlaneSettings(planes, settings)

  return planes.map((plane, index) => {
    const colors = merged[index]

    return colors === undefined
      ? plane
      : {
          ...plane,
          gridColor: colors.gridColor,
          blockColor: colors.isBlockColorSameAsGrid
            ? undefined
            : colors.blockColor,
        }
  })
}

/**
 * Keep only the colors that differ from each plane's own, so the settings
 * store what the user changed, and a plane's own colors stay its defaults. A
 * plane with no change drops out.
 *
 * @example
 * toPlaneOverrides(
 *   [{ id: "a", gridColor: "gray" }],
 *   [{ id: "a", gridColor: "blue", blockColor: "gray", isBlockColorSameAsGrid: true }]
 * )
 * // => [{ id: "a", gridColor: "blue" }]
 */
const toPlaneOverrides = (
  planes: readonly IsoPlane[],
  colors: readonly Required<IsoPlaneSettings>[]
): IsoPlaneSettings[] => {
  const own = mergePlaneSettings(planes, [])

  return colors.flatMap(entry => {
    const base = own.find(plane => plane.id === entry.id)
    const changed = Object.fromEntries(
      Object.entries(entry).filter(
        ([key, value]) =>
          key !== "id" && value !== base?.[key as keyof typeof base]
      )
    )

    return Object.keys(changed).length === 0
      ? []
      : [{ id: entry.id, ...changed }]
  })
}

export { mergePlaneSettings, toPlaneOverrides, toScenePlanes }
