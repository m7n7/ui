import { fuzzyMatch } from "@asd14/m/string"
import { Autocomplete as BaseAutocomplete } from "@base-ui/react/autocomplete"
import { Dialog as BaseDialog } from "@base-ui/react/dialog"
import { useMemo, useState } from "react"
import type { FC } from "react"

import css from "./command-palette.module.css"
import { COMMAND_PALETTE_LABELS } from "./labels.js"
import type { CommandPaletteLabels } from "./labels.js"
import { usePortalContainer } from "../../hooks/portal/portal.js"
import { cn } from "../../utils/cn.js"
import { markLetters } from "../../utils/mark-letters.js"
import { Box } from "../box/box.js"

type CommandPaletteItem = {
  /** The value `onSelect` gets when the user selects the item */
  id: string
  /** The first row of the item. The query matches it first */
  title: string
  /** The second row of the item, in a dimmer color. The query matches it after the title */
  description?: string
  /** The group that lists the item while the query is empty, eg. "Components" */
  group?: string
}

type CommandPaletteProps = {
  /** The items. An empty query lists them by group, in this order */
  "items": readonly CommandPaletteItem[]
  /** CommandPalette calls it with the item's `id` when the user selects it, then calls `onChange(false)` */
  "onSelect": (id: string) => void
  /** Whether the palette shows */
  // eslint-disable-next-line react/boolean-prop-naming -- the rule cannot read a quoted key
  "isOpen": boolean
  /** CommandPalette calls it with `false` on Esc, a click outside or a selection */
  "onChange": (isOpen: boolean) => void
  /**
   * Whether the palette dims the page and keeps the focus inside it. With
   * `false`, it does not draw a backdrop, and the user can scroll and click the page
   *
   * @default true
   */
  // eslint-disable-next-line react/boolean-prop-naming -- the rule cannot read a quoted key
  "isModal"?: boolean
  /** Name of the palette for screen readers, eg. "Pages" */
  "aria-label": string
  /** Text in the input while it is empty */
  "placeholder"?: string
  /**
   * The strings CommandPalette renders. Useful for i18n and screen readers. A
   * key left out uses its English default, from `COMMAND_PALETTE_LABELS`
   */
  "labels"?: Partial<CommandPaletteLabels>
  /** Classes on the popup */
  "className"?: string
}

/** An item as Base UI gets it: with the indexes of the letters the query matched */
type Entry = CommandPaletteItem & {
  titleIndexes: readonly number[]
  descriptionIndexes: readonly number[]
}

/** A group as Base UI gets it. The matches of a query sit in one ranked group */
type EntryGroup = {
  label: string
  items: readonly Entry[]
  isRanked: boolean
}

/** The items by group, each group at the place of its first item */
const toEntryGroups = (items: readonly CommandPaletteItem[]): EntryGroup[] =>
  [...new Set(items.map(item => item.group ?? ""))].map(label => ({
    label,
    items: items
      .filter(item => (item.group ?? "") === label)
      .map(item => ({ ...item, titleIndexes: [], descriptionIndexes: [] })),
    isRanked: false,
  }))

/** A title match ranks above any description match, then the best score wins */
const TITLE_RANK = 0
const DESCRIPTION_RANK = 1

/** An entry the query matches, with its rank and its score */
type Match = {
  entry: Entry
  rank: number
  score: number
}

/** The items the query matches, in one ranked group */
const rankEntries = (
  items: readonly CommandPaletteItem[],
  query: string
): EntryGroup[] => {
  const matches = items
    .flatMap((item): Match[] => {
      const titleMatch = fuzzyMatch(query, item.title)

      if (titleMatch) {
        return [
          {
            entry: {
              ...item,
              titleIndexes: titleMatch.indexes,
              descriptionIndexes: [],
            },
            rank: TITLE_RANK,
            score: titleMatch.score,
          },
        ]
      }

      const descriptionMatch =
        item.description === undefined
          ? undefined
          : fuzzyMatch(query, item.description)

      return descriptionMatch
        ? [
            {
              entry: {
                ...item,
                titleIndexes: [],
                descriptionIndexes: descriptionMatch.indexes,
              },
              rank: DESCRIPTION_RANK,
              score: descriptionMatch.score,
            },
          ]
        : []
    })
    .toSorted((a, b) => a.rank - b.rank || b.score - a.score)

  return matches.length === 0
    ? []
    : [{ label: "", items: matches.map(({ entry }) => entry), isRanked: true }]
}

type PaletteSearchProps = {
  items: readonly CommandPaletteItem[]
  placeholder: string | undefined
  labels: CommandPaletteLabels
  onSelect: (id: string) => void
}

/**
 * The input and the list under it. It mounts with the popup, so each open
 * starts with an empty query.
 */
const PaletteSearch: FC<PaletteSearchProps> = ({
  items,
  placeholder,
  labels,
  onSelect,
}) => {
  const [query, setQuery] = useState("")
  const trimmedQuery = query.trim()
  const entryGroups = useMemo(() => toEntryGroups(items), [items])
  const rankedGroups = useMemo(
    () => (trimmedQuery === "" ? undefined : rankEntries(items, trimmedQuery)),
    [items, trimmedQuery]
  )

  return (
    <BaseAutocomplete.Root
      items={entryGroups}
      // Base UI's filter keeps the items in their order. The ranked group
      // replaces it
      filteredItems={rankedGroups}
      filter={null}
      itemToStringValue={(entry: Entry) => entry.title}
      // The list sits in the palette, open while the palette shows
      inline={true}
      open={true}
      autoHighlight="always"
      keepHighlight={true}
      value={query}
      onValueChange={setQuery}>
      <BaseAutocomplete.Input
        className={css["input"]}
        aria-label={labels.input}
        placeholder={placeholder}
      />
      <BaseAutocomplete.Empty className={css["empty"]}>
        {labels.empty}
      </BaseAutocomplete.Empty>
      <BaseAutocomplete.List className={css["list"]}>
        {(group: EntryGroup) => (
          <BaseAutocomplete.Group
            key={group.label}
            className={css["group"]}
            items={group.items}>
            {!group.isRanked && group.label !== "" && (
              <BaseAutocomplete.GroupLabel className={css["group-label"]}>
                {group.label}
              </BaseAutocomplete.GroupLabel>
            )}
            <BaseAutocomplete.Collection>
              {(entry: Entry) => (
                <BaseAutocomplete.Item
                  key={entry.id}
                  className={css["item"]}
                  value={entry}
                  onClick={() => {
                    onSelect(entry.id)
                  }}>
                  <span className={css["title"]}>
                    {markLetters(entry.title, entry.titleIndexes, {
                      className: css["match"],
                    })}
                  </span>
                  {/* The spaces keep the title, the group and the
                      description apart in the item's name */}
                  {group.isRanked && entry.group !== undefined && (
                    <>
                      {" "}
                      <span className={css["item-group"]}>{entry.group}</span>
                    </>
                  )}
                  {entry.description !== undefined && (
                    <>
                      {" "}
                      <span className={css["description"]}>
                        {markLetters(
                          entry.description,
                          entry.descriptionIndexes,
                          { className: css["match"] }
                        )}
                      </span>
                    </>
                  )}
                </BaseAutocomplete.Item>
              )}
            </BaseAutocomplete.Collection>
          </BaseAutocomplete.Group>
        )}
      </BaseAutocomplete.List>
    </BaseAutocomplete.Root>
  )
}

/**
 * Window in the middle of the viewport that searches a list of items and
 * selects one. The user types to filter the items, as in fzf: a match in the
 * title ranks above a match in the description, and the matched letters show
 * underlined. An empty query lists the items by group. Each item takes two
 * rows: its title, then its description. ↑ and ↓ move the highlight, Enter
 * selects, Esc closes. Base UI owns the keys, the focus and the ARIA. The app
 * opens it, eg. on a key.
 *
 * @example
 * const [isOpen, setIsOpen] = useState(false)
 *
 * useKeyboard({ "/": { label: "Search", run: () => setIsOpen(true) } })
 *
 * <CommandPalette
 *   aria-label="Pages"
 *   items={[
 *     { id: "/box", title: "Box", group: "Components" },
 *     { id: "/grid", title: "Grid", description: "The cells of the kit" },
 *   ]}
 *   isOpen={isOpen}
 *   onChange={setIsOpen}
 *   onSelect={navigate}
 *   placeholder="Search pages"
 * />
 *
 * @see {@link Combobox} for a field that picks a value
 */
const CommandPalette: FC<CommandPaletteProps> = ({
  items,
  onSelect,
  isOpen,
  onChange,
  isModal = true,
  "aria-label": ariaLabel,
  placeholder,
  labels,
  className,
}) => {
  // Portal into the nearest `PortalContainerProvider`, so the window inherits
  // the tokens around it
  const { container } = usePortalContainer()

  return (
    <BaseDialog.Root
      open={isOpen}
      modal={isModal}
      onOpenChange={nextIsOpen => {
        onChange(nextIsOpen)
      }}>
      <BaseDialog.Portal container={container}>
        {isModal && <BaseDialog.Backdrop className={css["backdrop"]} />}
        <BaseDialog.Popup
          className={cn(css["base"], className)}
          aria-label={ariaLabel}>
          <Box className="px-1" hasShadow={true}>
            <PaletteSearch
              items={items}
              placeholder={placeholder}
              labels={{ ...COMMAND_PALETTE_LABELS, ...labels }}
              onSelect={id => {
                onSelect(id)
                onChange(false)
              }}
            />
          </Box>
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  )
}

CommandPalette.displayName = "MTNTCommandPalette"

export { CommandPalette }
export type { CommandPaletteItem, CommandPaletteProps }
