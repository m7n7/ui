import { useContext, useSyncExternalStore } from "react"
import type { FC } from "react"

import css from "./key-bar.module.css"
import { KeyboardIcon } from "../../../../components/icon/ui/asd14/keyboard-icon.js"
import { PowerlineSegment } from "../../../../components/powerline/powerline-segment.js"
import { Powerline } from "../../../../components/powerline/powerline.js"
import { cn } from "../../../../utils/cn.js"
import { formatKey } from "../../../../utils/keys.js"
import { KeyboardContext, getKeyboardContext } from "../../context.js"
import { useKeyboardShortcuts } from "../../hooks/keyboard-shortcuts/keyboard-shortcuts.js"
import type { ShortcutEntry } from "../../types.js"
import { findPath } from "../../utils/store.js"

type KeyBarSize = "sm" | "md" | "lg"

type KeyBarProps = {
  /**
   * The height, as Button's sizes: `sm` 1 row, `md` 2 rows, `lg` 3 rows
   *
   * @default "md"
   */
  size?: KeyBarSize
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
}

type ShortcutListProps = {
  entries: readonly ShortcutEntry[]
  isApple: boolean
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
}

/** A list of shortcuts, each its first key, then its label */
const ShortcutList: FC<ShortcutListProps> = ({
  entries,
  isApple,
  className,
}) => (
  <ul className={cn(css["list"], className)}>
    {entries.map(({ keys, label, layer }) => (
      <li key={`${layer} ${keys.join(",")}`} className={css["item"]}>
        <kbd>{formatKey(keys[0] ?? "", { isApple })}</kbd> {label}
      </li>
    ))}
  </ul>
)

/**
 * A row that shows the path of the active layer in a powerline segment, its
 * shortcuts, then base's. With no layer active, it shows base's only.
 * Each key shows before its label, and a shortcut with several keys shows its
 * first.
 *
 * @throws {Error} Outside a `KeyboardProvider`
 *
 * @example
 * <KeyboardProvider>
 *   <App />
 *   <KeyBar />
 * </KeyboardProvider>
 * // => workspace.settings   Esc Close · Tab Next      ? Settings · / Search
 *
 * @see {@link useKeyboardShortcuts} for the list it shows
 */
const KeyBar: FC<KeyBarProps> = ({ size = "md", className }) => {
  const { store } = getKeyboardContext(useContext(KeyboardContext))
  const shortcuts = useKeyboardShortcuts()
  // A string, so the snapshot compares equal between renders
  const pathText = useSyncExternalStore(store.subscribe, () => {
    const { layers, activeId } = store.getState()

    return findPath(layers, activeId).join(".")
  })
  const { isApple } = store.getState()
  const baseShortcuts = shortcuts.filter(entry => entry.layer === "base")
  const layerShortcuts = shortcuts.filter(entry => entry.layer !== "base")

  return (
    <div className={cn(css["base"], css[`size-${size}`], className)}>
      {pathText === "" ? undefined : (
        <Powerline>
          <PowerlineSegment tone="accent">
            <KeyboardIcon /> {pathText}
          </PowerlineSegment>
        </Powerline>
      )}
      <ShortcutList entries={layerShortcuts} isApple={isApple} />
      <ShortcutList
        entries={baseShortcuts}
        isApple={isApple}
        className={css["end"]}
      />
    </div>
  )
}

KeyBar.displayName = "ASD14KeyBar"

export { KeyBar }
export type { KeyBarProps, KeyBarSize }
