---
stage: alpha
---

# Isometric

`IsoWorkspace` draws planes of blocks in 2:1 pixel isometric, with a status line
and a settings drawer. The app owns the planes and the blocks as data.

## Vocabulary

| Term           | Means                                                                               |
| :------------- | :---------------------------------------------------------------------------------- |
| plane          | a flat level of the scene, with its grid and blocks                                 |
| cell           | a square of a plane, at a whole column `x` and row `y`                              |
| origin         | the cell (0, 0)                                                                     |
| grid           | the cells of a plane a block can go on, drawn as lines                              |
| block          | a cube on a cell                                                                    |
| wireframe      | the 12 edges of a block, drawn on an empty cell under the pointer                   |
| camera         | the point of a plane the scene centers on, with its zoom and angle                  |
| grid box       | the smallest rectangle that contains every cell of the grid                         |
| home           | the camera on the center of the grid box, at zoom 1 and angle 0                     |
| marker         | a vertical line through a point of the plane, faded above and below                 |
| mode           | what the pointer does: `normal` selects, `edit` adds and deletes                    |
| selection      | the one block selected in normal mode, drawn in the selection color                 |
| highlight      | a mark on any number of blocks, set by the app. Not built yet                       |
| snap           | an ease onto a step: a multiple of the angle step, or the center of a cell          |
| pixel rounding | every corner rounded to a whole pixel, at rest on a 45° step                        |
| panel          | a box over the scene that a status line button opens, eg. the keys                  |
| overlay        | a layer over the scene that the pointer passes through, eg. the debug numbers       |
| zoom step      | the zoom one notch of Shift + wheel adds or takes away, onto a multiple of the step |
| angle step     | the degrees Shift + drag turns by, and the steps a turn snaps to                    |
| palette token  | a color of the theme's palette, eg. `--asd14-dark-red`                              |
| scene          | the drawing of the planes, seen through the camera                                  |
| workspace      | the scene, with its status line and its settings drawer                             |

## Contract

```tsx
import { IsoWorkspace, toIsoWorkspaceState } from "@asd14/ui"
import type { IsoBlock, IsoPlane } from "@asd14/ui"

const PLANES: IsoPlane[] = [{ id: "domain", gridColor: "var(--asd14-dark3)" }]
const [blocks, setBlocks] = useState<IsoBlock[]>([])
const [state, setState] = useState(() => toIsoWorkspaceState(blocks))

<IsoWorkspace
  planes={PLANES}
  blocks={blocks}
  onCellClick={({ planeId, x, y }) =>
    setBlocks([...blocks, { id: crypto.randomUUID(), planeId, x, y }])
  }
  onBlockDelete={id => setBlocks(blocks.filter(block => block.id !== id))}
  state={state}
  onChange={setState}
/>
```

```ts
type IsoPlane = {
  /** Key of the plane, unique in the scene */
  id: string
  /** What the status line calls the plane, eg. "Product domain". Without it, its `id` */
  name?: string
  /** Any CSS color, eg. a palette token */
  gridColor: string
  /** Any CSS color. Without it, blocks take `gridColor` */
  blockColor?: string
}

type IsoBlock = {
  /** Key of the block, unique in the scene */
  id: string
  /** The `id` of its plane */
  planeId: string
  /** The column of its cell. The origin is 0, and left of it is negative */
  x: number
  /** The row of its cell. The origin is 0, and behind it is negative */
  y: number
}

type IsoCamera = {
  /** The column the scene centers on, in cells, any fraction */
  x: number
  /** The row the scene centers on, in cells, any fraction */
  y: number
  /** The scale of a block, from 0.5 to 2 */
  zoom: number
  /** The turn around the vertical axis, in degrees */
  angle: number
}

/**
 * What a workspace shows, eg. to save a session and bring it back. The app
 * holds it. The camera is the committed one: a drag changes it once, when it
 * ends
 */
type IsoWorkspaceState = {
  camera: IsoCamera
  mode: "normal" | "edit"
  selectedBlockId: string | undefined
  settings: IsoSceneSettings
  /** What opens over the scene. The keys and the debug numbers may both show */
  panels: { isSettingsOpen: boolean; isKeysOpen: boolean; isDebugOpen: boolean }
}
```

- The app holds the workspace's state as one object, the panels included, and
  passes it in `state`, with `onChange`
  - `toIsoWorkspaceState(blocks, patch)` builds the first state from any part of
    it, at any depth, eg. `{ camera: { zoom: 2 } }`, as a saved session. It
    fills in the rest with `mergeDeepBy(definedWins, …)` from `@asd14/m`, so a
    field set to `undefined` keeps its default, and a list replaces the default
    one whole
  - One reducer, `reduceIsoWorkspace` in `iso-workspace.reducer.ts`, makes every
    change: a key, a click, a setting, a panel or an app's action. The workspace
    calls it, then `onChange`. The app calls it on the state it holds, eg. a
    chat's tool call: `setState(state => reduceIsoWorkspace(state, action))`
    - `selectBlock` selects the block. To also center the camera, the app folds
      a `selectBlock` and a camera `setCenter` into one state, as a middle click
      does
    - `{ type: "camera", action }` changes the camera with `reduceIsoCamera`
  - `reduceIsoCamera` in `iso-camera.reducer.ts` changes the committed camera:
    `setCenter`, `setZoom`, `setAngle`, `goHome` and `zoomBy`
  - `useIsoCamera` keeps only the motion: a drag, or an ease, as a delta over
    the committed camera. The scene shows the committed camera plus the motion
    - The end of a drag calls `onChange` once, with the camera it ends on. A
      wheel notch calls it at once
    - A change of the committed camera eases the scene from the camera it shows
      to the new one

```text
IsoWorkspace                calls the app's reducer on the app's state, the hover, the keys of its `workspace` layer
  useIsoCamera()            the camera's motion and its reducer; the workspace passes the two halves it returns to IsoScene
  PortalContainerProvider   the drawer and every popup render inside the workspace
    IsoWorkspaceInner       its parts, inside the layer
      IsoScene              the SVG: the markers, and the gestures, which call the camera's moves; binds no keys, reports the hover
        IsoGrid             one plane: its lines, its cells and its blocks
          IsoBlock
      IsoKeysPanel          the keys as a man page, in a `keys` layer
      IsoDebugPanel         an Overlay at the top right of the scene, with the camera's numbers
      IsoStatusLine         under the scene, as nvim's: the mode and the plane, then the camera and the actions
      IsoSettings           its `settings` layer, its Drawer from the left edge, and the form
```

- The kit exports `IsoWorkspace`, and `IsoScene` with `useIsoCamera` for an app
  with a status line of its own
  - `useIsoCamera` takes the camera the app holds, and returns two halves: the
    camera the scene shows, and whether it moves, then the gestures' moves.
    `IsoScene` takes both

  ```tsx
  const [camera, setCamera] = useState(() => toIsoCamera(blocks))
  const [view, cameraActions] = useIsoCamera(blocks, {
    camera,
    onChange: setCamera,
    zoomStep: 0.5,
  })

  <IsoScene
    camera={view}
    cameraActions={cameraActions}
    planes={planes}
    blocks={blocks}
  />
  ```

- `IsoScene` takes each setting it reads as a prop, with the defaults of
  `ISO_SCENE_SETTINGS`
  - The camera's settings go to `useIsoCamera`: snap to cells, the zoom step and
    the angle step
- `IsoScene` takes planes and blocks as props, not as children
  - It sorts the drawing by depth, so it needs every block at once
- A color is any CSS color
  - The settings list the palette tokens, eg. `var(--asd14-dark-red)`
- A cell contains at most one block
- From milestone 2, planes stack: a plane above another draws over it
- `IsoScene` binds no keys, and needs no `KeyboardProvider`. It draws by `mode`,
  and reports the block under the pointer to `onBlockHover`
- `IsoWorkspace` binds the scene's keys, only those that do something in the
  mode, eg. `x` with the block under the pointer from `onBlockHover`
- `IsoWorkspace` renders three layers, so it needs a `KeyboardProvider`:
  - `workspace`, around the scene and the status line, with the scene's keys
  - `settings`, around the drawer
  - `keys`, the keys panel, which takes the focus when it opens, so `Esc` closes
    it first, and gives the focus back when it closes

## The grid

```text
empty plane         one block at (2, 0)
· · · · ·           · · · · · · ·
· · · · ·           · · · · · · ·
· · ◦ · ·           · · ◦ · ■ · ·
· · · · ·           · · · · · · ·
· · · · ·           · · · · · · ·
```

- `◦` marks the origin
- The grid is every cell at most 2 cells from the origin or from a block,
  counted along columns, rows or diagonals
  - An empty plane is the 5×5 around the origin
- A block goes on a cell of the grid only
- The scene draws each line of the grid once
  - A line fades 20% per cell of distance from the nearest block or the origin,
    as the mean of the cells on its two sides
  - Outside the grid counts as 3 cells away

## Cells and blocks

| A cell                                       | Draws                              |
| :------------------------------------------- | :--------------------------------- |
| empty                                        | the grid's lines, in `gridColor`   |
| empty, the pointer over it, in edit mode     | a wireframe, in `blockColor`       |
| with a block                                 | a filled block, in `blockColor`    |
| with the selected block                      | the block in the selection color   |
| with a block, the pointer over it, edit mode | the block in the error color       |
| under a marker                               | a faint fill in the marker's color |

- A block is a cube with a 16px side at zoom 1
  - Its top face is 32×16px, 4 kit columns by 1 kit row
  - Each side face is 16px tall
- The app creates and deletes the blocks. The scene only calls `onCellClick` and
  `onBlockDelete`

| Input                   | Normal mode                              | Edit mode                |
| :---------------------- | :--------------------------------------- | :----------------------- |
| click on a block        | selects it                               | calls `onBlockDelete`    |
| middle click on a block | selects it, and centers the camera on it | centers the camera on it |
| click on an empty cell  | clears the selection                     | calls `onCellClick`      |
| `x` over a block        | nothing                                  | calls `onBlockDelete`    |
| `e`                     | enters edit mode                         | -                        |
| `Esc`                   | clears the selection                     | returns to normal mode   |

- A key that does nothing in the mode, or whose handler the app leaves out, is
  not bound, so the key bar does not list it, eg. `x` in normal mode, `e` in
  edit mode, or `Esc` in normal mode with no selection
- A block under the pointer takes a pointer cursor in normal mode
- Dragging a block to another cell in edit mode is undecided, because the error
  color of a block under the pointer may mislead there

## The camera

| Input                   | Does                              |
| :---------------------- | :-------------------------------- |
| Shift + wheel           | zooms, from 0.5 to 2              |
| wheel                   | scrolls the page                  |
| horizontal drag         | turns the scene, to any angle     |
| Shift + horizontal drag | turns the scene by the angle step |
| middle-button drag      | moves the camera across the plane |
| `0`, its layer active   | goes home                         |
| `?`, its layer active   | shows the keys                    |

- The scene zooms and turns around the camera, shown at the center of the scene
- Each notch of Shift + wheel moves one zoom step, onto a multiple of the step.
  A trackpad's small moves add up to a notch of 100px
- A turn that ends within 5° of an angle step snaps to it
- A drag under 4px stays a click
- The camera stays inside the grid box
- With snap to cells on, the camera snaps to the center of its cell when a drag
  ends
- Home centers the camera on the grid box
  - With snap to cells on, a center between two cells goes to the cell nearer
    the origin
  - The camera does not follow a new block. Only going home moves it there

## Markers

- The origin marker stands on the center of the origin
- The camera marker stands on the camera, in its own color
- Each one extends 3 blocks above and below the plane, and fades to its ends

## The status line and the settings

One row under the scene, as nvim's status line, one look for what it shows and
what it does:

- On the left, a `Powerline`: the mode (`NORMAL` in the accent, `EDIT` in
  green), then the plane's `name`, or its `id`
  - A click on the mode switches it, as `e` and `Esc` do
- On the right, a `Powerline` that points left, as lualine's
  - the actions Home, Debug, Keys and Settings, as icons, on the row's
    background, parted by thin chevrons
  - then the zoom and the angle in one filled segment, and the camera's cell in
    the brightest, at the end
- Each segment says what it is, and its key or gesture, in a tooltip
- Debug and Keys take the accent while they show
- The mode loses its color while the workspace's layer is not active, as nvim
  dims the status line of a window without the focus
- Debug toggles an overlay of the camera's numbers at the top right of the
  scene, and Keys a panel of the keys. Each toggles on its own
  - The Keys panel is 40 columns wide and the overlay 32, so at 78 columns or
    more they sit side by side
  - The pointer passes through the overlay, so the scene keeps its gestures

The drawer opens over the workspace from its left edge, with a shadow on the
scene. It is modal: it holds the focus, and its backdrop covers the workspace
until it closes, so its `settings` layer stays active and `Esc` closes it. Its
content scrolls. A color setting shows the chosen color, and a click opens a
popup of the palette.

| Setting         | Takes                              | Default                   |
| :-------------- | :--------------------------------- | :------------------------ |
| grid color      | a palette token                    | the plane's `gridColor`   |
| block color     | the grid color, or a palette token | the plane's `blockColor`  |
| origin marker   | on or off, and a palette token     | on, the grid color        |
| camera marker   | on or off, and a palette token     | on, `--asd14-dark-purple` |
| selection color | a palette token                    | `--asd14-dark-yellow`     |
| snap to cells   | on or off                          | on                        |
| zoom step       | 0.1 to 0.5, in increments of 0.1   | 0.2                       |
| angle step      | 15° to 90°, in increments of 15°   | 15°                       |

- The settings are part of the state, so an app can save them
- A plane's colors in `planes` are its defaults. The settings change them in
  `state.settings.planes`, one entry per plane, eg.
  `{ id: "domain", gridColor: "var(--asd14-dark3)", isBlockColorSameAsGrid: true }`,
  so one `onChange` carries every change and an app saves the colors with the
  rest

## Drawing

The scene projects each corner itself and draws SVG. It does not use CSS 3D or a
3D library.

| The scene             | Draws its edges            |
| :-------------------- | :------------------------- |
| moving                | smooth                     |
| at rest on a 45° step | crisp, with pixel rounding |
| at rest off a step    | smooth                     |

- A 45° step draws crisp, but only a 90° step draws true 2:1 lines, at a zoom
  where a block's side is an even number of pixels. At 45°, the rounded cells
  alternate 22 and 23px
- The scene draws back to front, sorted by depth after the turn

## Kit primitives it adds

| Primitive           | Does                                                     |
| :------------------ | :------------------------------------------------------- |
| `useAnimationFrame` | calls a function on each frame, with the frame's time    |
| `useDragGesture`    | a drag with one button, past a threshold                 |
| `useWheelGesture`   | a run of wheel events, with a delta in pixels and an end |
| `useElementSize`    | the size of an element                                   |
| `useMergedRef`      | one ref for an element that several hooks need           |
| `Switch`            | on or off, a 2-column block sliding along a line         |
| `Slider`            | a number in a range, by a step                           |
| `Drawer`            | a drawer that slides in from an edge                     |
| `Tooltip`           | a short label over an element                            |
| `Toolbar`           | a row of icon buttons with tooltips, `sm`, `md` or `lg`  |
| `PowerlineSegment`  | a segment may act, as a button, and take a tooltip       |
| `NumberInput`       | a number, with − and + buttons on the grid               |
| `ColorSelect`       | the chosen color, and a popup of colors to choose from   |
| `utils/step.ts`     | clamp, round to a step, snap, normalize an angle         |
| `utils/palette.ts`  | the names of the palette's 28 colors                     |
| `DescriptionList`   | terms with their details, inline or stacked              |
| `utils/bounds.ts`   | the box around points, and keeping a point inside it     |
| `CssVariableStyle`  | a `style` that sets CSS custom properties                |

- The gesture and size hooks return a ref, so they attach whenever the element
  mounts

## Milestones

1. One plane: the grid, hover and click, the camera, the markers, the status
   line and the settings
2. Several planes, stacked top-down: each plane drives the ones under it, eg.
   the product domain, then the specification, then the implementation. The
   first plane in `planes` sits on top
   - Open: how far apart two planes sit
   - Open: a plane's name and legend, eg. beside it, as in a diagram
3. Labels and colors of blocks
   - A block takes a `label`, drawn flat above its top face. It shows on hover
     and on the selected block; the one nearest the camera draws on top
   - A block takes its own `color`, on every face. Without it, it takes its
     plane's `blockColor`
   - A plane's blocks are its legend, eg. "Domain concepts" is a block
   - Open: where a plane's name shows, alone and when stacked
4. Links between blocks: inside a plane, eg. a relationship, and from a plane to
   the one under it, eg. a schema derived from a domain block

## Docs

In the sidebar, `Features :: Isometric` has four pages. Each page assumes the
pages before it in this list:

1. Isometric, in `src/features/isometric/docs/`
   1. Demo: an app that uses every part of the feature
   2. Terms: scene, plane, cell, origin, grid, block and camera
   3. Parts: which part to use, the `KeyboardProvider` that `IsoWorkspace`
      needs, and a link to each page below
2. `IsoScene`, in `src/features/isometric/ui/iso-scene/docs/`
   1. The scene: `IsoScene` with `useIsoCamera`, an empty plane
   2. Blocks: the modes and the selection
   3. Hover: `onBlockHover`
   4. Settings: the markers and the selection color, as props
   5. Tokens: of the scene and the grid
3. `useIsoCamera`, in `src/features/isometric/hooks/iso-camera/docs/`
   1. The camera: the two halves the hook returns, the grid box and home
   2. Gestures: the zoom step, the angle step and the snaps
   3. Moves: `reduceIsoCamera`, and the order the gestures call the moves in
   4. Props: the camera, its `onChange`, the snap to cells and the two steps
4. `IsoWorkspace`, in `src/features/isometric/iso-workspace/docs/`
   1. The workspace: `IsoWorkspace`, with its keys, the status line, the panels
      and the settings
   2. Keyboard layers: `workspace`, `settings` and `keys`
   3. State: the camera at rest, a saved session with `toIsoWorkspaceState`, and
      a change from the app with `reduceIsoWorkspace`
   4. Plane colors: a plane's own colors as defaults
   5. Actions: `reduceIsoWorkspace`, from outside
   6. Labels: the strings, eg. in Dutch

## After the MVP

- The keyboard: move between cells and place a block with the keys
- What a screen reader reads for a cell
- Highlights: `highlightedBlockIds` in the state, any number of blocks, with a
  look apart from the selection
- Drag a block to another cell, in edit mode
- Trackpads and touch screens: a pinch and a two-finger scroll. The scene takes
  a mouse only for now

## Parked

- Fading with the distance from the viewer
- A canvas renderer, if the SVG gets slow: the reducer, the projection and the
  ease are pure and carry over
  - The cheaper first step: pan and zoom through the SVG's `viewBox`, so only a
    turn projects every corner again
    - Strokes need `vector-effect: non-scaling-stroke`
