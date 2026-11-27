import { fuzzyMatch } from "@asd14/m"
import { Combobox as BaseCombobox } from "@base-ui/react/combobox"
import type { BaseUIEvent } from "@base-ui/react/types"
import { useMemo, useState } from "react"
import type { FC, FocusEvent, KeyboardEvent, ReactNode, Ref } from "react"

import css from "./combobox.module.css"
import { COMBOBOX_LABELS } from "./labels.js"
import type { ComboboxLabels } from "./labels.js"
import { usePortalContainer } from "../../hooks/portal/hook.js"
import { cn } from "../../utils/cn.js"
import { TriangleDownIcon } from "../icon/triangle-down-icon.js"
import { usePopupPosition } from "../popover/use-popup-position.js"

type ComboboxItem = {
  /** The value `onChange` gets when the user picks the item */
  value: string
  /** Visible name of the item. The query matches it */
  label: string
  /**
   * Whether the user cannot pick the item. It stays in the list, dimmed
   *
   * @default false
   */
  disabled?: boolean
}

type ComboboxGroup = {
  /**
   * Visible name of the group, above its items while the query is empty.
   * Leave it out for a flat list, in one group
   */
  label?: string
  items: readonly ComboboxItem[]
}

type ComboboxProps = {
  "className"?: string
  /** The `id` of the input, so a `Label` with the same `htmlFor` names it */
  "id"?: string
  /**
   * Name of the combobox for screen readers, eg. "Page". Leave it out when a
   * `Label` names the combobox
   */
  "aria-label"?: string
  /** The items, in groups. An empty query lists them in this order */
  "groups": readonly ComboboxGroup[]
  /**
   * The value of the picked item, `undefined` for none. Pass it with
   * `onChange`. Leave the key out, and the combobox keeps its own state
   */
  "value"?: string
  /** The value of the item picked at first, when the combobox keeps its own state */
  "defaultValue"?: string
  /** Text in the input while it is empty */
  "placeholder"?: string
  /** Combobox calls it with the item's value when the user picks it */
  "onChange"?: (value: string) => void
  /**
   * Draw a 1px border around the list. Leave it out where the list opens next
   * to lines of its own, eg. a table, so the border does not double them
   *
   * @default true
   */
  // eslint-disable-next-line react/boolean-prop-naming -- the rule cannot read a quoted key
  "hasPopupBorder"?: boolean
  /**
   * The strings Combobox writes on its own, eg. in the language of the page.
   * Each one left out keeps its default, from `COMBOBOX_LABELS`
   */
  "labels"?: Partial<ComboboxLabels>
  /** The input, eg. to focus it */
  "ref"?: Ref<HTMLInputElement>
}

/** An item as Base UI gets it: with its group, and the indexes of the letters the query matched */
type Entry = ComboboxItem & {
  group: string
  indexes: readonly number[]
}

/** A group as Base UI gets it. The matches of a query sit in one ranked group */
type EntryGroup = {
  label: string
  items: readonly Entry[]
  isRanked: boolean
}

/** Ctrl and these keys move the highlight, as in fzf and Emacs */
const CTRL_KEYS: Readonly<Record<string, string>> = {
  n: "ArrowDown",
  p: "ArrowUp",
}

const toEntryGroups = (groups: readonly ComboboxGroup[]): EntryGroup[] =>
  groups.map(group => ({
    label: group.label ?? "",
    items: group.items.map(item => ({
      ...item,
      group: group.label ?? "",
      indexes: [],
    })),
    isRanked: false,
  }))

/** The entries the query matches, best score first, in one ranked group */
const rankEntries = (
  entryGroups: readonly EntryGroup[],
  query: string
): EntryGroup[] => {
  const matches = entryGroups
    .flatMap(group => group.items)
    .flatMap(entry => {
      const match = fuzzyMatch(query, entry.label)

      return match ? [{ entry, match }] : []
    })
    .toSorted((a, b) => b.match.score - a.match.score)

  return matches.length === 0
    ? []
    : [
        {
          label: "",
          items: matches.map(({ entry, match }) => ({
            ...entry,
            indexes: match.indexes,
          })),
          isRanked: true,
        },
      ]
}

/** The label, with each run of matched letters in a `mark` */
const markLetters = (
  label: string,
  indexes: readonly number[]
): ReactNode[] => {
  const marked = new Set(indexes)
  const runs: { text: string; isMatch: boolean }[] = []

  for (let index = 0; index < label.length; index++) {
    const isMatch = marked.has(index)
    const lastRun = runs.at(-1)

    if (lastRun?.isMatch === isMatch) {
      lastRun.text += label.charAt(index)
    } else {
      runs.push({ text: label.charAt(index), isMatch })
    }
  }

  return runs.map((run, index) =>
    run.isMatch ? (
      <mark key={index} className={css["match"]}>
        {run.text}
      </mark>
    ) : (
      run.text
    )
  )
}

/**
 * Turn Ctrl+N and Ctrl+P into the arrow keys, which Base UI handles. Some
 * browsers keep Ctrl+N for a new window, and never send it to the page
 */
const moveHighlight = (event: KeyboardEvent<HTMLInputElement>) => {
  const key = event.ctrlKey ? CTRL_KEYS[event.key] : undefined

  if (key === undefined) {
    return
  }

  event.preventDefault()
  event.currentTarget.dispatchEvent(
    new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true })
  )
}

/**
 * Select the text of the input, so the first key the user types replaces the
 * picked item's label
 */
const selectText = (event: FocusEvent<HTMLInputElement>) => {
  event.currentTarget.select()
}

type ListPositionerProps = {
  /** The portal container, whose `--asd14-unit-column` sets the column */
  container: HTMLElement | null | undefined
  children: ReactNode
}

/**
 * Place the list under the input, its left edge on the input's, so it stays on
 * the grid. Near an edge of the viewport, Base UI shifts it onto a column. It
 * mounts only while the list is open, so a closed Combobox listens to no
 * resize.
 */
const ListPositioner: FC<ListPositionerProps> = ({ container, children }) => (
  <BaseCombobox.Positioner {...usePopupPosition(container)}>
    {children}
  </BaseCombobox.Positioner>
)

/**
 * Input on a fill, 2 rows high, that opens a list of grouped items under it.
 * The arrow on its right opens the list on a click.
 * The user types to filter the items, as in fzf, and picks one. An empty
 * query lists the groups in order. A query lists the matches in one list,
 * best first, each with its matched letters underlined and its group on the
 * right. Focus selects the text of the input, so typing replaces the picked
 * item's label. Base UI owns the keys, the focus and the ARIA: ↑ and ↓, or
 * Ctrl+N and Ctrl+P, move the highlight, Enter picks. Esc with the list open
 * closes it and puts back the picked item's label. Esc with the list closed
 * keeps the label and moves the focus out of the input. Name it with a
 * `Label` and `id`, or with `aria-label`.
 *
 * @example
 * <Label htmlFor="text-font">Text font</Label>
 * <Combobox
 *   id="text-font"
 *   groups={[{ items: [{ value: "fira-code", label: "Fira Code" }] }]}
 *   value={font}
 *   onChange={setFont}
 * />
 *
 * @example
 * <Combobox
 *   aria-label="Page"
 *   groups={[
 *     { label: "Foundations", items: [{ value: "/grid", label: "Grid" }] },
 *     {
 *       label: "Components",
 *       items: [{ value: "/code-block", label: "CodeBlock" }],
 *     },
 *   ]}
 *   value={pathname}
 *   onChange={navigate}
 *   placeholder="Search pages"
 *   hasPopupBorder={false}
 * />
 */
const Combobox: FC<ComboboxProps> = props => {
  const {
    className,
    id,
    "aria-label": ariaLabel,
    groups,
    value,
    defaultValue,
    placeholder,
    onChange,
    hasPopupBorder = true,
    labels,
    ref,
  } = props
  const { trigger, empty } = { ...COMBOBOX_LABELS, ...labels }
  // A `value` key, even `undefined`, holds the state: Base UI picks none for
  // `null`, and keeps its own state for `undefined`
  const isControlled = "value" in props
  const entryGroups = useMemo(() => toEntryGroups(groups), [groups])
  const entries = useMemo(
    () => entryGroups.flatMap(group => group.items),
    [entryGroups]
  )
  const selectedEntry = useMemo(
    () => entries.find(entry => entry.value === value),
    [entries, value]
  )
  const defaultEntry = entries.find(entry => entry.value === defaultValue)
  // Base UI fills the input with the picked item's label, and reports each
  // change of the input after that
  const [query, setQuery] = useState(
    (isControlled ? selectedEntry : defaultEntry)?.label ?? ""
  )
  const trimmedQuery = query.trim()

  // Base UI clears the input and the picked item on Esc with the list closed.
  // The Combobox never has an empty value, so Esc keeps the picked item's label
  // and leaves the input instead
  const handleKeyDown = (
    event: BaseUIEvent<KeyboardEvent<HTMLInputElement>>
  ) => {
    const isListOpen =
      event.currentTarget.getAttribute("aria-expanded") === "true"

    if (event.key !== "Escape" || isListOpen) {
      moveHighlight(event)

      return
    }

    event.preventBaseUIHandler()
    event.currentTarget.blur()
  }

  const rankedGroups = useMemo(
    () =>
      trimmedQuery === "" ? undefined : rankEntries(entryGroups, trimmedQuery),
    [entryGroups, trimmedQuery]
  )
  // Portal into the nearest `PortalContainerProvider`, so the list inherits
  // the tokens around it
  const { container } = usePortalContainer()

  return (
    <BaseCombobox.Root
      items={entryGroups}
      // Base UI's filter keeps the items in their order. The ranked group
      // replaces it. While the input shows the picked item's label, Base UI
      // lists every group instead
      filteredItems={rankedGroups}
      filter={null}
      value={isControlled ? (selectedEntry ?? null) : undefined}
      defaultValue={isControlled ? undefined : (defaultEntry ?? null)}
      isItemEqualToValue={(item, selected) => item.value === selected.value}
      autoHighlight={true}
      onInputValueChange={setQuery}
      onValueChange={entry => {
        if (entry !== null) {
          onChange?.(entry.value)
        }
      }}>
      <div className={cn(css["base"], className)}>
        <BaseCombobox.Input
          ref={ref}
          className={css["input"]}
          id={id}
          aria-label={ariaLabel}
          placeholder={placeholder}
          onKeyDown={handleKeyDown}
          onFocus={selectText}
        />
        {/* Base UI keeps the arrow out of the tab order: the keys open the
            list from the input */}
        <BaseCombobox.Trigger className={css["trigger"]} aria-label={trigger}>
          <TriangleDownIcon />
        </BaseCombobox.Trigger>
      </div>
      <BaseCombobox.Portal container={container}>
        <ListPositioner container={container}>
          <BaseCombobox.Popup
            className={cn(
              css["popup"],
              !hasPopupBorder && css["popup-borderless"]
            )}>
            <BaseCombobox.Empty className={css["empty"]}>
              {empty}
            </BaseCombobox.Empty>
            <BaseCombobox.List className={css["list"]}>
              {(group: EntryGroup) => (
                <BaseCombobox.Group
                  key={group.label}
                  className={css["group"]}
                  items={group.items}>
                  {!group.isRanked && group.label !== "" && (
                    <BaseCombobox.GroupLabel className={css["group-label"]}>
                      {group.label}
                    </BaseCombobox.GroupLabel>
                  )}
                  <BaseCombobox.Collection>
                    {(entry: Entry) => (
                      <BaseCombobox.Item
                        key={entry.value}
                        className={css["item"]}
                        value={entry}
                        disabled={entry.disabled}>
                        <span className={css["item-label"]}>
                          {markLetters(entry.label, entry.indexes)}
                        </span>
                        {/* The space keeps the label and the group two
                            words in the item's name */}
                        {group.isRanked && entry.group !== "" && (
                          <>
                            {" "}
                            <span className={css["item-group"]}>
                              {entry.group}
                            </span>
                          </>
                        )}
                      </BaseCombobox.Item>
                    )}
                  </BaseCombobox.Collection>
                </BaseCombobox.Group>
              )}
            </BaseCombobox.List>
          </BaseCombobox.Popup>
        </ListPositioner>
      </BaseCombobox.Portal>
    </BaseCombobox.Root>
  )
}

Combobox.displayName = "ASD14Combobox"

export { Combobox }
export type { ComboboxGroup, ComboboxItem, ComboboxProps }
