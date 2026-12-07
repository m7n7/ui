import {
  useCallback,
  useEffect,
  useEffectEvent,
  useImperativeHandle,
  useMemo,
  useState,
} from "react"
import type { FC, RefObject } from "react"

import css from "./iso-workspace.module.css"
import { reduceWorkspace, toInitialState } from "./iso-workspace.reducer.js"
import type {
  IsoWorkspaceAction,
  IsoWorkspaceDefaultState,
  IsoWorkspaceReducedState,
  IsoWorkspaceState,
} from "./iso-workspace.reducer.js"
import { toSceneShortcuts } from "./iso-workspace.shortcuts.js"
import { useControlledFields } from "../../../hooks/controlled-fields/controlled-fields.js"
import { PortalContainerProvider } from "../../../hooks/portal/provider.js"
import { cn } from "../../../utils/cn.js"
import { useKeyboard } from "../../keyboard/hooks/keyboard/keyboard.js"
import { KeyboardLayer } from "../../keyboard/layer/layer.js"
import { useIsoCamera } from "../hooks/iso-camera/iso-camera.js"
import type {
  IsoCameraActions,
  IsoCameraView,
} from "../hooks/iso-camera/iso-camera.js"
import { LONG_EASE } from "../hooks/iso-camera/iso-camera.reducer.js"
import { ISO_WORKSPACE_LABELS } from "../labels.js"
import type { IsoWorkspaceLabels } from "../labels.js"
import type { IsoSceneSettings } from "../settings.js"
import type { IsoBlock, IsoCell, IsoPlane } from "../types.js"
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

/** Moves an app asks of the workspace. Each one changes its state */
type IsoWorkspaceActions = {
  /** Select a block, and ease the camera onto its cell */
  selectBlock: (blockId: string) => void
  /** Ease the camera onto the center of a cell */
  centerOnCell: (cell: IsoCell) => void
  /** Ease the camera home: the center of the grid box, at zoom 1 and angle 0 */
  goHome: () => void
  /** Ease the zoom to a value from 0.5 to 2 */
  zoomTo: (zoom: number) => void
}

type IsoWorkspaceProps = {
  /** The planes and their colors. The settings change the colors in `state` */
  "planes": IsoPlane[]
  "blocks": IsoBlock[]
  /** A click on an empty cell, in edit mode. The app creates the block */
  "onCellClick"?: IsoSceneProps["onCellClick"]
  /** `x` over a block, in edit mode. The app deletes the block */
  "onBlockDelete"?: (blockId: string) => void
  /**
   * The fields of the state the app holds, eg. `{ selectedBlockId }`. Pass
   * them with `onStateChange`. The workspace keeps every field left out. The
   * first render decides which fields are the app's. The camera is never the
   * app's: restore it with `defaultState`, and move it with `actionsRef`
   */
  "state"?: Partial<IsoWorkspaceReducedState>
  /**
   * The state at first, eg. a saved session: any part of it, at any depth, eg.
   * `{ camera: { zoom: 2 }, panels: { isDebugOpen: true } }`. The workspace
   * fills in the rest
   */
  "defaultState"?: IsoWorkspaceDefaultState
  /**
   * Called with each new state: a key, a click, a setting or an action. A
   * move of the camera calls it once, when the camera comes to rest
   */
  "onStateChange"?: (state: IsoWorkspaceState) => void
  /** The moves an app asks of the workspace, eg. from a chat's tool call */
  "actionsRef"?: RefObject<IsoWorkspaceActions | null>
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
  state: IsoWorkspaceReducedState
  dispatch: (action: IsoWorkspaceAction) => void
  camera: IsoCameraView
  cameraActions: IsoCameraActions
  labels: IsoWorkspaceLabels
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

  const togglePanel = (panel: "keys" | "debug") => {
    dispatch({ type: "togglePanel", panel })
  }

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
        onSelect={blockId => {
          dispatch({ type: "selectBlock", blockId })
        }}
        onCellClick={onCellClick}
        onBlockDelete={onBlockDelete}
        onBlockHover={onBlockHover}
        {...sceneSettings}
      />
      {isKeysOpen ? (
        <IsoKeysPanel
          className={css["panel"]}
          labels={labels}
          onClose={() => {
            togglePanel("keys")
          }}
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
        onModeChange={mode => {
          dispatch({ type: "setMode", mode })
        }}
        onHome={() => {
          cameraActions.goHome()
        }}
        onSettings={() => {
          dispatch({ type: "setSettingsOpen", isOpen: true })
        }}
        isDebugOpen={isDebugOpen}
        onDebug={() => {
          togglePanel("debug")
        }}
        isKeysOpen={isKeysOpen}
        onKeys={() => {
          togglePanel("keys")
        }}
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
 * It holds the camera, the mode, the selection and the settings, or reads
 * all but the camera from `state`. The app holds the planes and the blocks.
 *
 * @example
 * <IsoWorkspace
 *   planes={planes}
 *   blocks={blocks}
 *   onCellClick={({ planeId, x, y }) =>
 *     setBlocks([...blocks, { id: crypto.randomUUID(), planeId, x, y }])
 *   }
 *   onBlockDelete={id => setBlocks(blocks.filter(block => block.id !== id))}
 * />
 */
const IsoWorkspace: FC<IsoWorkspaceProps> = props => {
  const {
    planes,
    blocks,
    onCellClick,
    onBlockDelete,
    "state": controlledState,
    defaultState,
    onStateChange,
    actionsRef,
    "aria-label": ariaLabel,
    className,
    labels,
  } = props
  const allLabels = useMemo(
    () => ({ ...ISO_WORKSPACE_LABELS, ...labels }),
    [labels]
  )
  const { camera: defaultCamera, ...defaultFields } = defaultState ?? {}
  const [state, setState] = useControlledFields(controlledState, {
    defaultValue: toInitialState(defaultFields),
    onChange: next => {
      // A function declaration, hoisted: it runs in an event, after this
      // render reaches the camera it reports
      // eslint-disable-next-line @typescript-eslint/no-use-before-define
      reportState(next)
    },
  })

  // `useControlledFields` stores the state, the app's fields included, and
  // the reducer changes it. Each action builds on the newest state, so two
  // keys before a render both apply
  const dispatch = useCallback(
    (action: IsoWorkspaceAction) => {
      setState(previous => reduceWorkspace(previous, action))
    },
    [setState]
  )

  const { isCameraSnapped, zoomStep, angleStep } = state.settings
  const [camera, cameraActions] = useIsoCamera(blocks, {
    defaultCamera,
    isSnapped: isCameraSnapped,
    zoomStep,
    angleStep,
  })

  // The app gets the whole state: the reducer's fields and the camera of this
  // render
  function reportState(next: IsoWorkspaceReducedState) {
    onStateChange?.({ ...next, camera: camera.camera })
  }

  // The camera at rest, once per move: not each frame of an ease or a drag
  const isCameraAtRest = !camera.isEasing && !camera.isDragging
  const reportCamera = useEffectEvent(() => {
    reportState(state)
  })
  useEffect(() => {
    if (isCameraAtRest) {
      reportCamera()
    }
  }, [isCameraAtRest, camera.camera])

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

  const { easeTo, goHome } = cameraActions
  useImperativeHandle(
    actionsRef,
    () => ({
      selectBlock: blockId => {
        const block = blocks.find(item => item.id === blockId)
        if (block === undefined) return

        dispatch({ type: "selectBlock", blockId })
        easeTo({ x: block.x, y: block.y }, { duration: LONG_EASE })
      },
      centerOnCell: ({ x, y }) => {
        easeTo({ x, y }, { duration: LONG_EASE })
      },
      goHome,
      zoomTo: zoom => {
        easeTo({ zoom })
      },
    }),
    [blocks, dispatch, easeTo, goHome]
  )

  return (
    <KeyboardLayer
      name="workspace"
      // Only the keys that do something in the mode, so the key bar lists
      // only those
      shortcuts={toSceneShortcuts({
        mode: state.mode,
        hasSelection: state.selectedBlockId !== undefined,
        labels: allLabels,
        onModeChange: mode => {
          dispatch({ type: "setMode", mode })
        },
        onClearSelection: () => {
          dispatch({ type: "selectBlock", blockId: undefined })
        },
        onDelete:
          onBlockDelete === undefined
            ? undefined
            : () => {
                if (hoveredBlockId !== undefined) {
                  deleteBlock(hoveredBlockId)
                  setHoveredBlockId(undefined)
                }
              },
        onHome: goHome,
        onKeys: () => {
          dispatch({ type: "togglePanel", panel: "keys" })
        },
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
        />
      </PortalContainerProvider>
    </KeyboardLayer>
  )
}

IsoWorkspace.displayName = "ASD14IsoWorkspace"

export { IsoWorkspace }
export type { IsoWorkspaceActions, IsoWorkspaceProps }
export type {
  IsoWorkspaceDefaultState,
  IsoWorkspacePanels,
  IsoWorkspaceReducedState,
  IsoWorkspaceState,
} from "./iso-workspace.reducer.js"
