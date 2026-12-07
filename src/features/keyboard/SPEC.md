---
stage: alpha
---

# Keyboard

`KeyboardLayer` gives a part of the page its shortcuts, in a named layer.

- One layer is active at a time
- A key runs the active layer's shortcut, else one that works anywhere

## Vocabulary

| Term         | Means                                                                                                         |
| :----------- | :------------------------------------------------------------------------------------------------------------ |
| key          | what the user presses, as a shortcut names it, eg. `e`, `Escape`, `ctrl+k`                                    |
| shortcut     | one or more keys, a label and the function they run, eg. `e`, "Edit mode"                                     |
| region       | an element, and everything React renders inside it                                                            |
| layer        | a named set of shortcuts on a region, eg. `workspace`. A name uses letters, digits and `-`, and is not `base` |
| base         | the layer without a region: its shortcuts run anywhere, eg. `?` and `/`                                       |
| active layer | the one layer whose shortcuts run, besides base                                                               |
| parent       | a layer whose region contains another's, in React's tree                                                      |
| path         | a layer's name, after its parents' names, eg. `workspace.settings`                                            |
| key bar      | a row that shows the path, the active layer's shortcuts, then base's                                          |

<!-- sh41: "layer" comes from old Mutant, as programmable keyboards use it.
Its dotted paths, eg. `base.product.work.card`, gave the app a structure the
user could see and search. Here the path comes from the nesting -->

## Contract

```tsx
import {
  KeyBar,
  KeyboardLayer,
  KeyboardProvider,
  useKeyboard,
  useKeyboardShortcuts,
} from "@asd14/ui"

<KeyboardProvider areLayersVisible={isDebug}>
  <App />
  <KeyBar />
</KeyboardProvider>

<KeyboardLayer
  name="workspace"
  shortcuts={{
    e: { label: "Edit mode", run: toEdit },
    Escape: { label: "Normal mode", run: toNormal },
  }}>
  <IsoScene />
  <IsoStatusLine />
  <Drawer>
    <KeyboardLayer name="settings" shortcuts={{ Escape: close }}>…</KeyboardLayer>
  </Drawer>
</KeyboardLayer>
```

```ts
useKeyboard({ "?,F1": { label: "Settings", run: openSettings } })
// adds the shortcuts to the nearest layer around it, else to base
// => [{ path: ["workspace"], isActive: true }, activate]: that layer, or base

useKeyboard()
// binds nothing, reads the nearest layer, eg. a status line that dims

useKeyboardShortcuts()
// => [
//   { keys: ["Escape"], label: "Close", layer: "workspace.settings", run },
//   { keys: ["?", "F1"], label: "Settings", layer: "base", run },
// ]
// what the user can press now: the active layer's shortcuts, then base's
// whose keys the active layer does not use
```

- `KeyboardLayer` renders a `div`. `render`, as in Base UI, puts the layer on
  another element, eg. `render={<section />}`
- `areLayersVisible` defaults to `false`
- `run` gets the key's event
- A layer's owner passes its shortcuts as the `shortcuts` prop. The components
  inside the layer read it with `useKeyboard`
- Two layers may share a name, so no hook takes one. The context tells a
  component which layer it is in

<!-- sh41: `KeyboardLayer` and `useKeyboard` replace `useShortcuts` and
`setLayer`. A component, not a hook with a ref, makes a layer: its context
reaches a parent through a portal, eg. a drawer's, which a ref cannot -->

## Activation

The provider tracks the active layer. No layer is active at first: only base's
shortcuts run, and the path is empty.

These change the active layer:

- Focus moves into a region, or a pointer presses in it: the layer of the
  innermost region around that point
- The app calls `activate()`, eg. when it opens an editor
- The active layer unmounts: its nearest mounted parent, else none
- Focus moves, or a pointer presses, outside every region, eg. to a page link or
  on the page's margin: none

A layer inside a portal has as parent the layer that renders the portal, in
React's tree. So when a drawer closes, the layer that rendered it becomes
active.

A blur does not change the active layer.

```text
click workspace A          A active    e → edit mode in A
click workspace B          B active    e → edit mode in B
click the page margin      none        e → base's, if it binds e
open B's settings drawer   settings    e → base's, if it binds e
close the drawer           B active    Escape → normal mode in B
```

## Keys

- A key runs the **active** layer's shortcut, else **base's**, skipping
  in-between layers
  - Due to UX/DX:
    - The user will never remember the stack of shortcuts and create a mental
      mask of keys, knowing that "x" is on the 2nd layer under. They will only
      remember the base layer, keys like "F1" or "/", and the layer they are
      currently on.
    - User might arrive on a section through multiple paths, assuming they will
      distinguish is unreasonable
  - Due to tech:
    - A parent may be unmounted, eg. a list the next view replaced
- A comma separates the keys of one shortcut, eg. `/,$mod+k`
- A key is its modifiers, then its name, joined by `+`:

  ```text
  key       = modifier+ … + name      modifiers in any order and case
  modifier  = ctrl | alt | shift | meta | $mod | [shift]
  name      = a character: k  K  ?  1  +  -     or a key name: Escape  Space  ArrowUp  F1
  ```

  - `$mod` is ⌘ on Apple's platforms, Ctrl elsewhere
  - `[shift]` may or may not be held, eg. `[shift]+?`. With a character, plain
    `shift` works the same way: `shift+k` is `K`, `shift+?` is `?`
  - With Alt held, a letter, a digit or Space matches by its physical key, so
    `alt+k` works on a Mac, where Option+K types `˚`
  - `+` is a name too, eg. `+` or `ctrl++`
  - A key throws when it is empty, has spaces around it, names an unknown
    modifier, has no name after its modifiers, or holds Alt with punctuation,
    eg. `"e,"`, `"e, E"`, `ctrl+` or `alt+?`. On a Mac, Option changes a
    punctuation key's character, and its place varies by layout, so it would
    never match

- A key that runs a shortcut prevents the browser's default action, eg. `/`
  focuses the search field and does not type `/` into it
- A key bound twice in one layer throws, with both labels in the error, eg. `e`
  and `e,E`, or two components that bind `?` in base
- Two regions with the same layer name are two layers, eg. two workspaces
- A key in a text field types, and does not run a shortcut. `Escape` moves the
  focus out of the kit's fields
- A key whose event has `defaultPrevented` set does not run a shortcut, eg.
  `Escape` that closed a Base UI dialog

Recommendations:

- Keep base short: the keys that work anywhere, eg. `?`, `F1`, `/`

## Display

The key bar, with the focus in a workspace's settings drawer:

```text
workspace.settings   Esc Close · Tab Next            ? Settings · / Search
```

A Keys panel, as a man page lists its options:

```text
e
    Edit mode: click a cell to add a block
Esc
    Normal mode, or clear the selection
```

The regions, with `areLayersVisible` on:

```text
┌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌┐
╎┌──────────────────────────(workspace)┐╎
╎│ the scene                           │╎
╎├─────────────────────────────────────┤╎
╎│ NORMAL  domain         100% 0°  1,0 │╎
╎└─────────────────────────────────────┘╎
└╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌┘
```

- A key shows short, eg. `Escape` as `Esc`, `ctrl+k` as `Ctrl+K`, `meta` as `⌘`
  on a Mac
- A key shows before its label, bold and in the accent color, everywhere: the
  key bar, a Keys panel, a tooltip
  - In a tooltip's reverse video, the key is bold in the tooltip's own color, in
    brackets, eg. `[0] Home`: the accent fails contrast there
- `KeyBar` shows a shortcut with several keys by its first key
- `areLayersVisible` outlines each region with a dotted line, half a column
  outside its edge, and puts the layer's name in its top-right corner, as a
  round tag in reverse video. The active layer's line and name are in the accent
  color
  - The line is an outline, and the name sits inside the region: a region that
    clips, eg. with `overflow: hidden`, clips what its children draw outside its
    edge, but not its outline
  - A region without a box, eg. `display: contents`, shows neither
- `data-asd14-keyboard-layers-visible` on an element outlines the layers inside
  it only, eg. one example on a page

## Docs

In the sidebar, `Features :: Keyboard` has these pages, each with an icon for
its type:

- Keyboard: the overview of layers, activation and keys
- `KeyboardProvider`
- `KeyboardLayer`
- `useKeyboard`
- `useKeyboardShortcuts`
- `KeyBar`

## Milestones

1. `KeyboardProvider`, `KeyboardLayer`, `useKeyboard`, `useKeyboardShortcuts`,
   and the tests of the key lookup
2. The docs site: a "Keyboard layers" checkbox next to "Grid", and a sticky
   `KeyBar` at the bottom
3. `IsoWorkspace`:
   - its keys on a `workspace` layer, around its scene and status line
   - a `settings` layer on its drawer
   - a `keys` layer on its Keys panel, which takes the focus, so `Escape` closes
     it first
   - its status line dims while its layer is not active
4. The docs pages

## Not built

- Fallback through the parents, see Keys
- A layer the app names in full, eg. `workspace.settings`. The nesting builds
  the path
- Resetting the active layer on a blur

## After the MVP

- A setting that turns off the single-character keys of base, as WCAG 2.1.4
  asks. Until then, `?` and `/` do not meet it
- Sequences, eg. `g i`, with a popup of the next keys, as Emacs which-key does
- Keys the user remaps
- A tooltip that reads its shortcut from the layer
- Every mounted layer's shortcuts, eg. `useKeyboardShortcuts({ isAll: true })`,
  for a command palette on `ctrl+p` in base
