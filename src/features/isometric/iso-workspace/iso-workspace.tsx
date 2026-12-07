import { useCallback, useMemo, useState } from "react"
import type { FC } from "react"

import css from "./iso-workspace.module.css"
import { reduceIsoWorkspace } from "./iso-workspace.reducer.js"
import type {
  IsoWorkspaceAction,
  IsoWorkspaceState,
} from "./iso-workspace.reducer.js"
import { toSceneShortcuts } from "./iso-workspace.shortcuts.js"
import { PortalContainerProvider } from "../../../hooks/portal/provider.js"
import { cn } from "../../../utils/cn.js"
import { useKeyboard } from "../../keyboard/hooks/keyboard/keyboard.js"
import { KeyboardLayer } from "../../keyboard/layer/layer.js"
import { useIsoCamera } from "../hooks/iso-camera/iso-camera.js"
import type {
  IsoCameraActions,
  IsoCameraView,
} from "../hooks/iso-camera/iso-camera.js"
import { ISO_WORKSPACE_LABELS } from "../labels.js"
import type { IsoWorkspaceLabels } from "../labels.js"
import type { IsoSceneSettings } from "../settings.js"
import type { IsoBlock, IsoCamera, IsoMode, IsoPlane } from "../types.js"
import { IsoDebugPanel } from "../ui/iso-debug-panel/iso-debug-panel.js"
import { IsoKeysPanel } from "../ui/iso-keys-panel/iso-keys-panel.js"
import { IsoScene } from "../ui/iso-scene/iso-scene.js"
import type { IsoSceneProps } from "../ui/iso-scene/iso-scene.js"
import { IsoSettings } from "../ui/iso-settings/iso-settings.js"
import { IsoStatusLine } from "../ui/iso-status-line/iso-status-line.js"
import {
  mergePlaneSettings,
  toPlaneOverrides,
  toScenePlanes,
} from "../utils/planes.js"

type IsoWorkspaceProps = {
  /** The planes and their colors. The settings change the colors in `state` */
  "planes": IsoPlane[]
  "blocks": IsoBlock[]
  /** A click on an empty cell, in edit mode. The app creates the block */
  "onCellClick"?: IsoSceneProps["onCellClick"]
  /** `x` over a block, in edit mode. The app deletes the block */
  "onBlockDelete"?: (blockId: string) => void
  /**
   * What the workspace shows: the camera, the mode, the selection, the
   * settings and the panels. Build the first one with `toIsoWorkspaceState`,
   * and change it with `reduceIsoWorkspace`
   */
  "state": IsoWorkspaceState
  /**
   * Called with each new state: a key, a click or a setting. A drag of the
   * camera calls it once, when it ends
   */
  "onChange": (state: IsoWorkspaceState) => void
  /** The name of the scene, for screen readers */
  "aria-label"?: string
  /** Classes on the root element, eg. a utility like `stack-2` */
  "className"?: string
  /**
   * The strings IsoWorkspace renders. Useful for i18n and screen readers. A
   * key left out uses its English default, from `ISO_WORKSPACE_LABELS`
   */
  "labels"?: Partial<IsoWorkspaceLabels>
}

type IsoWorkspaceInnerProps = Pick<
  IsoWorkspaceProps,
  "planes" | "blocks" | "onCellClick" | "aria-label"
> & {
  state: IsoWorkspaceState
  /** Applies the actions in order, and reports the state once */
  dispatch: (...actions: IsoWorkspaceAction[]) => void
  camera: IsoCameraView
  cameraActions: IsoCameraActions
  labels: IsoWorkspaceLabels
  /** Takes the camera home: the status line's Home */
  onHome: () => void
  /** Deletes a block: the workspace's state and the app's */
  onBlockDelete: (blockId: string) => void
  /** The block under the pointer, as the scene reports it */
  onBlockHover: (blockId: string | undefined) => void
}

/**
 * The workspace's parts inside its `workspace` layer, so they read the layer
 * with `useKeyboard`, eg. to make it active again when the drawer closes.
 */
const IsoWorkspaceInner: FC<IsoWorkspaceInnerProps> = ({
  planes,
  blocks,
  onCellClick,
  "aria-label": ariaLabel,
  state,
  dispatch,
  camera,
  cameraActions,
  labels,
  onBlockDelete,
  onBlockHover,
  onHome,
}) => {
  const { isSettingsOpen, isKeysOpen, isDebugOpen } = state.panels
  const [, activate] = useKeyboard()

  // The settings layer stays mounted around the closed drawer, and the focus
  // may land outside the workspace, eg. after a click on the backdrop. The
  // workspace takes the keys back
  const closeSettings = useCallback(() => {
    dispatch({ type: "setSettingsOpen", isOpen: false })
    activate()
  }, [dispatch, activate])

  // The planes the scene draws, in the settings' colors, and every plane's
  // full colors for the form. Memo, so IsoSettings keeps its props across
  // camera frames and does not render again
  // The camera's settings go to `useIsoCamera`, not the scene
  const {
    planes: planeSettings,
    isCameraSnapped,
    zoomStep,
    angleStep,
    ...sceneSettings
  } = state.settings
  const scenePlanes = useMemo(
    () => toScenePlanes(planes, planeSettings),
    [planes, planeSettings]
  )
  // The form returns every plane's full colors. Store only what the user
  // changed, so a plane's own colors stay its defaults
  const saveSettings = useCallback(
    (next: IsoSceneSettings) => {
      dispatch({
        type: "setSettings",
        settings: {
          ...next,
          planes: toPlaneOverrides(
            planes,
            mergePlaneSettings(planes, next.planes)
          ),
        },
      })
    },
    [planes, dispatch]
  )
  const settingsValue = useMemo(
    () => ({
      ...state.settings,
      planes: mergePlaneSettings(planes, state.settings.planes),
    }),
    [planes, state.settings]
  )

  const selectBlock = useCallback(
    (blockId: string | undefined) => {
      dispatch({ type: "selectBlock", blockId })
    },
    [dispatch]
  )
  // In edit mode, a selection would leave the mode: the camera moves alone
  const centerOnBlock = useCallback(
    (blockId: string) => {
      const block = blocks.find(item => item.id === blockId)
      if (block === undefined) return

      const center: IsoWorkspaceAction = {
        type: "camera",
        action: { type: "setCenter", x: block.x, y: block.y, blocks },
      }

      if (state.mode === "normal") {
        dispatch({ type: "selectBlock", blockId }, center)
      } else {
        dispatch(center)
      }
    },
    [blocks, state.mode, dispatch]
  )
  const changeMode = useCallback(
    (mode: IsoMode) => {
      dispatch({ type: "setMode", mode })
    },
    [dispatch]
  )
  const openSettings = useCallback(() => {
    dispatch({ type: "setSettingsOpen", isOpen: true })
  }, [dispatch])
  const toggleKeys = useCallback(() => {
    dispatch({ type: "togglePanel", panel: "keys" })
  }, [dispatch])
  const toggleDebug = useCallback(() => {
    dispatch({ type: "togglePanel", panel: "debug" })
  }, [dispatch])

  return (
    <>
      <IsoScene
        className={css["scene"]}
        aria-label={ariaLabel}
        planes={scenePlanes}
        blocks={blocks}
        camera={camera}
        cameraActions={cameraActions}
        mode={state.mode}
        selectedBlockId={state.selectedBlockId}
        onSelect={selectBlock}
        onCenter={centerOnBlock}
        onCellClick={onCellClick}
        onBlockDelete={onBlockDelete}
        onBlockHover={onBlockHover}
        {...sceneSettings}
      />
      {isKeysOpen ? (
        <IsoKeysPanel
          className={css["panel"]}
          labels={labels}
          onClose={toggleKeys}
        />
      ) : undefined}
      {isDebugOpen ? (
        <IsoDebugPanel
          className={css["debug"]}
          title={labels.debug}
          camera={camera.camera}
          mode={state.mode}
          selectedBlockId={state.selectedBlockId}
          blockCount={blocks.length}
        />
      ) : undefined}
      <IsoStatusLine
        className={css["status-line"]}
        mode={state.mode}
        planeName={planes[0]?.name ?? planes[0]?.id ?? ""}
        camera={camera.camera}
        labels={labels}
        onModeChange={changeMode}
        onHome={onHome}
        onSettings={openSettings}
        isDebugOpen={isDebugOpen}
        onDebug={toggleDebug}
        isKeysOpen={isKeysOpen}
        onKeys={toggleKeys}
      />
      <IsoSettings
        isOpen={isSettingsOpen}
        onClose={closeSettings}
        value={settingsValue}
        onChange={saveSettings}
        labels={labels}
      />
    </>
  )
}

/**
 * A workspace of planes of blocks in 2:1 pixel isometric: the scene, a
 * status line under it, and a settings drawer that opens over it from the left.
 * In normal mode a click selects a block, and in edit mode it asks the app to
 * create one.
 *
 * It binds the scene's keys to its `workspace` layer, only those that do
 * something in the mode. The drawer's keys sit in a `settings` layer and the
 * keys panel's in a `keys` layer, so it needs a `KeyboardProvider` above it.
 *
 * The app holds its state: the camera, the mode, the selection, the settings
 * and the panels, as it holds the planes and the blocks. The app changes the
 * state with `reduceIsoWorkspace`, the reducer the workspace calls too.
 *
 * @example
 * const [state, setState] = useState(() => toIsoWorkspaceState(blocks))
 *
 * <IsoWorkspace
 *   planes={planes}
 *   blocks={blocks}
 *   state={state}
 *   onChange={setState}
 *   onCellClick={({ planeId, x, y }) =>
 *     setBlocks([...blocks, { id: crypto.randomUUID(), planeId, x, y }])
 *   }
 *   onBlockDelete={id => setBlocks(blocks.filter(block => block.id !== id))}
 * />
 *
 * @see {@link reduceIsoWorkspace} to change the state from the app, eg. select a block
 */
const IsoWorkspace: FC<IsoWorkspaceProps> = props => {
  const {
    planes,
    blocks,
    onCellClick,
    onBlockDelete,
    state,
    onChange,
    "aria-label": ariaLabel,
    className,
    labels,
  } = props
  const allLabels = useMemo(
    () => ({ ...ISO_WORKSPACE_LABELS, ...labels }),
    [labels]
  )

  // The app's reducer, on the app's state: the workspace keeps none of it.
  // Several actions fold into one state, so the app gets one onChange
  const dispatch = useCallback(
    (...actions: IsoWorkspaceAction[]) => {
      onChange(actions.reduce(reduceIsoWorkspace, state))
    },
    [state, onChange]
  )

  const { isCameraSnapped, zoomStep, angleStep } = state.settings
  const changeCamera = useCallback(
    (camera: IsoCamera) => {
      onChange({ ...state, camera })
    },
    [state, onChange]
  )
  const [camera, cameraActions] = useIsoCamera(blocks, {
    camera: state.camera,
    onChange: changeCamera,
    isSnapped: isCameraSnapped,
    zoomStep,
    angleStep,
  })

  // The scene owns the hover. The workspace keeps the block it reports, for
  // `x`, which deletes the block under the pointer
  const [hoveredBlockId, setHoveredBlockId] = useState<string>()

  const deleteBlock = useCallback(
    (blockId: string) => {
      dispatch({ type: "deleteBlock", blockId })
      onBlockDelete?.(blockId)
    },
    [dispatch, onBlockDelete]
  )
  const deleteHoveredBlock = useCallback(() => {
    if (hoveredBlockId !== undefined) {
      deleteBlock(hoveredBlockId)
      setHoveredBlockId(undefined)
    }
  }, [hoveredBlockId, deleteBlock])
  const changeMode = useCallback(
    (mode: IsoMode) => {
      dispatch({ type: "setMode", mode })
    },
    [dispatch]
  )
  const clearSelection = useCallback(() => {
    dispatch({ type: "selectBlock", blockId: undefined })
  }, [dispatch])
  const goHome = useCallback(() => {
    dispatch({
      type: "camera",
      action: { type: "goHome", blocks, isSnapped: isCameraSnapped },
    })
  }, [dispatch, blocks, isCameraSnapped])
  const toggleKeys = useCallback(() => {
    dispatch({ type: "togglePanel", panel: "keys" })
  }, [dispatch])

  return (
    <KeyboardLayer
      name="workspace"
      // Only the keys that do something in the mode, so the key bar lists
      // only those
      shortcuts={toSceneShortcuts({
        mode: state.mode,
        hasSelection: state.selectedBlockId !== undefined,
        labels: allLabels,
        onModeChange: changeMode,
        onClearSelection: clearSelection,
        onDelete: onBlockDelete === undefined ? undefined : deleteHoveredBlock,
        onHome: goHome,
        onKeys: toggleKeys,
      })}
      render={<div className={cn(css["base"], className)} />}>
      {/* Everything the workspace renders stays in its box: the drawer, and
          every popup, eg. a tooltip or a ColorSelect's palette. The drawer and
          its popups share one container, so the modal hides neither */}
      <PortalContainerProvider>
        <IsoWorkspaceInner
          planes={planes}
          blocks={blocks}
          onCellClick={onCellClick}
          aria-label={ariaLabel}
          state={state}
          dispatch={dispatch}
          camera={camera}
          cameraActions={cameraActions}
          labels={allLabels}
          onBlockDelete={deleteBlock}
          onBlockHover={setHoveredBlockId}
          onHome={goHome}
        />
      </PortalContainerProvider>
    </KeyboardLayer>
  )
}

IsoWorkspace.displayName = "ASD14IsoWorkspace"

export { IsoWorkspace }
export type { IsoWorkspaceProps }
export type {
  IsoWorkspaceAction,
  IsoWorkspacePanels,
  IsoWorkspaceState,
  IsoWorkspaceStatePatch,
} from "./iso-workspace.reducer.js"
