import { definedWins } from "@asd14/m/any-value"
import { mergeDeepBy } from "@asd14/m/object"
import type { MergeDeepByPatch } from "@asd14/m/object"

import {
  reduceIsoCamera,
  toIsoCamera,
} from "../hooks/iso-camera/iso-camera.reducer.js"
import type { IsoCameraPublicAction } from "../hooks/iso-camera/iso-camera.reducer.js"
import { ISO_SCENE_SETTINGS } from "../settings.js"
import type { IsoSceneSettings } from "../settings.js"
import type { IsoBlock, IsoCamera, IsoMode } from "../types.js"

/** What opens over the scene. The keys and the debug numbers may both show */
type IsoWorkspacePanels = {
  isSettingsOpen: boolean
  isKeysOpen: boolean
  isDebugOpen: boolean
}

/**
 * What a workspace shows, eg. to save a session and bring it back. The app
 * holds it. The camera is the committed one: a drag changes it once, when it
 * ends
 */
type IsoWorkspaceState = {
  camera: IsoCamera
  mode: IsoMode
  selectedBlockId: string | undefined
  settings: IsoSceneSettings
  panels: IsoWorkspacePanels
}

/** Each way the workspace's state changes: a key, a click, a setting or an app's action */
type IsoWorkspaceAction =
  | { type: "setMode"; mode: IsoMode }
  /** Also returns to normal mode, where a selection shows */
  | { type: "selectBlock"; blockId: string | undefined }
  /** The app deletes the block. The selection clears when it was that block */
  | { type: "deleteBlock"; blockId: string }
  | { type: "setSettings"; settings: IsoSceneSettings }
  | { type: "setSettingsOpen"; isOpen: boolean }
  | { type: "togglePanel"; panel: "keys" | "debug" }
  /** Changes the camera, with `reduceIsoCamera` */
  | { type: "camera"; action: IsoCameraPublicAction }

/**
 * The state an app starts a workspace with: any part of it, at any depth, eg.
 * `{ camera: { zoom: 2 } }`. `toIsoWorkspaceState` fills in the rest from its
 * defaults. A list, eg. `settings.planes`, replaces the default one whole
 */
type IsoWorkspaceStatePatch = MergeDeepByPatch<IsoWorkspaceState>

const CLOSED_PANELS: IsoWorkspacePanels = {
  isSettingsOpen: false,
  isKeysOpen: false,
  isDebugOpen: false,
}

/**
 * Build the state a workspace starts with: the home camera, normal mode, no
 * selection, the default settings and every panel closed, then `patch`, eg. a
 * saved session, laid over them at every depth. A field the patch sets to
 * `undefined` keeps its default.
 *
 * @example
 * toIsoWorkspaceState(blocks, { mode: "edit" }).mode
 * // => "edit"
 */
const toIsoWorkspaceState = (
  blocks: readonly IsoBlock[],
  patch: IsoWorkspaceStatePatch = {}
): IsoWorkspaceState => {
  const { camera, ...fields } = patch
  // Typed as the state, so a patch may set any value of a field, not only
  // the default's literal
  const base: Omit<IsoWorkspaceState, "camera"> = {
    mode: "normal",
    selectedBlockId: undefined,
    settings: ISO_SCENE_SETTINGS,
    panels: CLOSED_PANELS,
  }
  const state = mergeDeepBy(definedWins, base, fields)

  return {
    ...state,
    camera: toIsoCamera(blocks, {
      camera,
      isSnapped: state.settings.isCameraSnapped,
    }),
  }
}

/**
 * Apply one action to the workspace's state, and return the new state. The
 * app and the workspace both change the state with it.
 *
 * @example
 * setState(state => reduceIsoWorkspace(state, { type: "selectBlock", blockId: "user" }))
 * // => selects "user", in normal mode
 *
 * @see {@link reduceIsoCamera} for the camera's actions
 */
const reduceIsoWorkspace = (
  state: IsoWorkspaceState,
  action: IsoWorkspaceAction
): IsoWorkspaceState => {
  switch (action.type) {
    case "setMode": {
      return { ...state, mode: action.mode }
    }
    case "selectBlock": {
      return { ...state, selectedBlockId: action.blockId, mode: "normal" }
    }
    case "deleteBlock": {
      return action.blockId === state.selectedBlockId
        ? { ...state, selectedBlockId: undefined }
        : state
    }
    case "setSettings": {
      return { ...state, settings: action.settings }
    }
    case "setSettingsOpen": {
      return {
        ...state,
        panels: { ...state.panels, isSettingsOpen: action.isOpen },
      }
    }
    case "togglePanel": {
      return action.panel === "keys"
        ? {
            ...state,
            panels: { ...state.panels, isKeysOpen: !state.panels.isKeysOpen },
          }
        : {
            ...state,
            panels: {
              ...state.panels,
              isDebugOpen: !state.panels.isDebugOpen,
            },
          }
    }
    case "camera": {
      return { ...state, camera: reduceIsoCamera(state.camera, action.action) }
    }
  }
}

export { reduceIsoWorkspace, toIsoWorkspaceState }
export type {
  IsoWorkspaceAction,
  IsoWorkspacePanels,
  IsoWorkspaceState,
  IsoWorkspaceStatePatch,
}
