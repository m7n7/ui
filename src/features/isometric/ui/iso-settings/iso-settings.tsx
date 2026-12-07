import { memo } from "react"

import css from "./iso-settings.module.css"
import { ColorSelect } from "../../../../components/color-select/color-select.js"
import { Drawer } from "../../../../components/drawer/drawer.js"
import { Heading } from "../../../../components/index.js"
import { NumberInput } from "../../../../components/number-input/number-input.js"
import { Slider } from "../../../../components/slider/slider.js"
import { Switch } from "../../../../components/switch/switch.js"
import { usePortalContainer } from "../../../../hooks/portal/portal.js"
import { clamp, toNearestStep } from "../../../../utils/step.js"
import { KeyboardLayer } from "../../../keyboard/layer/layer.js"
import type { IsoWorkspaceLabels } from "../../labels.js"
import type { IsoPlaneSettings, IsoSceneSettings } from "../../settings.js"
import { toOriginMarkerColor } from "../../utils/markers.js"
import { PALETTE_OPTIONS } from "../../utils/palette.js"

const ZOOM_STEP_MIN = 0.1
const ZOOM_STEP_MAX = 0.5
const ANGLE_STEP_MIN = 15
const ANGLE_STEP_MAX = 90

/** The settings, with every plane's full colors, eg. from `mergePlaneSettings` */
type IsoSettingsValue = Omit<IsoSceneSettings, "planes"> & {
  planes: Required<IsoPlaneSettings>[]
}

type IsoSettingsProps = {
  /** Whether the drawer shows */
  isOpen: boolean
  /** Esc, a click outside or Close */
  onClose: () => void
  value: IsoSettingsValue
  /** Called with the whole new settings, after any one changes */
  onChange: (value: IsoSceneSettings) => void
  labels: IsoWorkspaceLabels
}

const clampZoomStep = (step: number) =>
  clamp(toNearestStep(step, 0.1), { min: ZOOM_STEP_MIN, max: ZOOM_STEP_MAX })

const clampAngleStep = (step: number) =>
  clamp(toNearestStep(step, 15), { min: ANGLE_STEP_MIN, max: ANGLE_STEP_MAX })

/**
 * The settings of a scene, as a form in a drawer: each plane's colors, the
 * selection, the markers and the camera. It takes the settings as one value,
 * and calls `onChange` with the whole new value when any one changes. The
 * drawer sits in a `settings` layer, so `Esc` closes it.
 *
 * It renders again only when a prop changes, not on each frame of the camera.
 *
 * @example
 * <IsoSettings
 *   isOpen={isOpen}
 *   onClose={close}
 *   value={{ ...settings, planes: mergePlaneSettings(planes, settings.planes) }}
 *   onChange={setSettings}
 *   labels={ISO_WORKSPACE_LABELS}
 * />
 */
const IsoSettings = memo<IsoSettingsProps>(
  ({ isOpen, onClose, value, onChange, labels }) => {
    // The drawer slides over the nearest portal container, eg. the
    // workspace's, and its popups render in the same one
    const { container } = usePortalContainer()

    const update = (patch: Partial<IsoSceneSettings>) => {
      onChange({ ...value, ...patch })
    }
    const updatePlane = (id: string, patch: Partial<IsoPlaneSettings>) => {
      update({
        planes: value.planes.map(plane =>
          plane.id === id ? { ...plane, ...patch } : plane
        ),
      })
    }

    return (
      // React passes the focus from the drawer's portal up to this layer. Its
      // element adds no box: the drawer slides over the container
      <KeyboardLayer
        name="settings"
        className={css["layer"]}
        shortcuts={{ Escape: { label: labels.close, run: onClose } }}>
        <Drawer
          title={labels.settings}
          isOpen={isOpen}
          onChange={nextIsOpen => {
            if (!nextIsOpen) {
              onClose()
            }
          }}
          container={container}
          side="left"
          labels={{ close: labels.close }}>
          <div className={css["base"]}>
            {value.planes.map(plane => (
              <section key={plane.id} className={css["section"]}>
                <Heading level={3}>
                  {labels.colors}: {plane.id}
                </Heading>
                <hr />
                <div className={css["row"]}>
                  <span>{labels.gridColor}</span>
                  <ColorSelect
                    aria-label={labels.gridColor}
                    options={PALETTE_OPTIONS}
                    value={plane.gridColor}
                    onChange={color => {
                      updatePlane(plane.id, { gridColor: color })
                    }}
                  />
                </div>
                <div className={css["row"]}>
                  <span>{labels.blockColor}</span>
                  {plane.isBlockColorSameAsGrid ? (
                    <span />
                  ) : (
                    <ColorSelect
                      aria-label={labels.blockColor}
                      options={PALETTE_OPTIONS}
                      value={plane.blockColor}
                      onChange={color => {
                        updatePlane(plane.id, { blockColor: color })
                      }}
                    />
                  )}
                </div>
                <Switch
                  isChecked={plane.isBlockColorSameAsGrid}
                  onChange={isBlockColorSameAsGrid => {
                    updatePlane(plane.id, { isBlockColorSameAsGrid })
                  }}>
                  {labels.sameAsGrid}
                </Switch>
              </section>
            ))}

            <section className={css["section"]}>
              <Heading level={3}>{labels.selection}</Heading>
              <hr />
              <div className={css["row"]}>
                <span>{labels.selectionColor}</span>
                <ColorSelect
                  aria-label={labels.selectionColor}
                  options={PALETTE_OPTIONS}
                  value={value.selectionColor}
                  onChange={selectionColor => {
                    update({ selectionColor })
                  }}
                />
              </div>
            </section>

            <section className={css["section"]}>
              <Heading level={3}>{labels.markers}</Heading>
              <hr />
              <div className={css["row"]}>
                <Switch
                  isChecked={value.hasOriginMarker}
                  onChange={hasOriginMarker => {
                    update({ hasOriginMarker })
                  }}>
                  {labels.originMarker}
                </Switch>
                <ColorSelect
                  aria-label={labels.originMarker}
                  options={PALETTE_OPTIONS}
                  value={toOriginMarkerColor(value, value.planes) ?? ""}
                  onChange={originMarkerColor => {
                    update({ originMarkerColor })
                  }}
                />
              </div>
              <div className={css["row"]}>
                <Switch
                  isChecked={value.hasCameraMarker}
                  onChange={hasCameraMarker => {
                    update({ hasCameraMarker })
                  }}>
                  {labels.cameraMarker}
                </Switch>
                <ColorSelect
                  aria-label={labels.cameraMarker}
                  options={PALETTE_OPTIONS}
                  value={value.cameraMarkerColor}
                  onChange={cameraMarkerColor => {
                    update({ cameraMarkerColor })
                  }}
                />
              </div>
            </section>

            <section className={css["section"]}>
              <Heading level={3}>{labels.camera}</Heading>
              <hr />
              <Switch
                isChecked={value.isCameraSnapped}
                onChange={isCameraSnapped => {
                  update({ isCameraSnapped })
                }}>
                {labels.snapCamera}
              </Switch>
              <p>{labels.zoomStep}</p>
              <div className={css["step"]}>
                <Slider
                  aria-label={labels.zoomStep}
                  min={ZOOM_STEP_MIN}
                  max={ZOOM_STEP_MAX}
                  step={0.1}
                  value={value.zoomStep}
                  onChange={zoomStep => {
                    update({ zoomStep: clampZoomStep(zoomStep) })
                  }}
                />
                <NumberInput
                  aria-label={labels.zoomStep}
                  min={ZOOM_STEP_MIN}
                  max={ZOOM_STEP_MAX}
                  step={0.1}
                  value={value.zoomStep}
                  onChange={zoomStep => {
                    if (zoomStep !== undefined) {
                      update({ zoomStep: clampZoomStep(zoomStep) })
                    }
                  }}
                />
              </div>
              <p>{labels.angleStep}</p>
              <div className={css["step"]}>
                <Slider
                  aria-label={labels.angleStep}
                  min={ANGLE_STEP_MIN}
                  max={ANGLE_STEP_MAX}
                  step={15}
                  value={value.angleStep}
                  onChange={angleStep => {
                    update({ angleStep: clampAngleStep(angleStep) })
                  }}
                />
                <NumberInput
                  aria-label={labels.angleStep}
                  min={ANGLE_STEP_MIN}
                  max={ANGLE_STEP_MAX}
                  step={15}
                  value={value.angleStep}
                  onChange={angleStep => {
                    if (angleStep !== undefined) {
                      update({ angleStep: clampAngleStep(angleStep) })
                    }
                  }}
                />
              </div>
            </section>
          </div>
        </Drawer>
      </KeyboardLayer>
    )
  }
)

IsoSettings.displayName = "ASD14IsoSettings"

export { IsoSettings }
export type { IsoSettingsProps, IsoSettingsValue }
