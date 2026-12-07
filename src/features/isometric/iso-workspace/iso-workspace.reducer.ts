import { definedWins, mergeDeepBy } from "@asd14/m"
import type { MergeDeepByPatch } from "@asd14/m"

import { ISO_SCENE_SETTINGS } from "../settings.js"
import type { IsoSceneSettings } from "../settings.js"
import type { IsoCamera, IsoMode } from "../types.js"

/** What opens over the scene. The keys and the debug numbers may both show */
type IsoWorkspacePanels = {
  isSettingsOpen: boolean
  isKeysOpen: boolean
  isDebugOpen: boolean
}

/**
 * What a workspace holds, eg. to save a session and bring it back. The camera
 * is the camera at rest: the workspace reports it once each move ends
 */
type IsoWorkspaceState = {
  camera: IsoCamera
  mode: IsoMode
  selectedBlockId: string | undefined
  settings: IsoSceneSettings
  panels: IsoWorkspacePanels
}

/**
 * The state the reducer changes, and the fields an app may hold: all but the
 * camera, which `useIsoCamera` holds
 */
type IsoWorkspaceReducedState = Omit<IsoWorkspaceState, "camera">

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

/**
 * The state an app starts a workspace with: any part of it, at any depth, eg.
 * `{ camera: { zoom: 2 } }`. The workspace fills in the rest from its
 * defaults. A list, eg. `settings.planes`, replaces the default one whole
 */
type IsoWorkspaceDefaultState = MergeDeepByPatch<IsoWorkspaceState>

const CLOSED_PANELS: IsoWorkspacePanels = {
  isSettingsOpen: false,
  isKeysOpen: false,
  isDebugOpen: false,
}

/**
 * Build the state a workspace starts with: normal mode, no selection, the
 * default settings and every panel closed, then what the app passes, eg. a
 * saved session, laid over them at every depth. A field the app sets to
 * `undefined` keeps its default. The camera starts in `useIsoCamera`.
 *
 * @example
 * toInitialState({ mode: "edit" }).mode
 * // => "edit"
 */
const toInitialState = (
  defaultState: MergeDeepByPatch<IsoWorkspaceReducedState> = {}
): IsoWorkspaceReducedState => {
  // Typed as the state, so a patch may set any value of a field, not only
  // the default's literal
  const base: IsoWorkspaceReducedState = {
    mode: "normal",
    selectedBlockId: undefined,
    settings: ISO_SCENE_SETTINGS,
    panels: CLOSED_PANELS,
  }

  return mergeDeepBy(definedWins, base, defaultState)
}

/**
 * Apply one action to the workspace's state, and return the new state.
 *
 * @example
 * reduceWorkspace(state, { type: "selectBlock", blockId: "user" })
 * // => { ...state, selectedBlockId: "user", mode: "normal" }
 */
const reduceWorkspace = (
  state: IsoWorkspaceReducedState,
  action: IsoWorkspaceAction
): IsoWorkspaceReducedState => {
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
  }
}

export { reduceWorkspace, toInitialState }
export type {
  IsoWorkspaceAction,
  IsoWorkspaceDefaultState,
  IsoWorkspacePanels,
  IsoWorkspaceReducedState,
  IsoWorkspaceState,
}
