import { Combobox } from "@asd14/ui"
import type { ComboboxGroup } from "@asd14/ui"
import { useShortcut } from "@self/hooks/use-shortcut/index.ts"
import { ROUTES, isRouteId } from "@self/utils/routes.ts"
import { useMemo, useRef } from "react"
import type { FC } from "react"
import { useLocation, useNavigate } from "react-router"

import css from "./index.module.css"
import { usePageMetas } from "../../hook.ts"
import { GROUP_LABELS, PAGE_GROUP } from "../../utils/groups.ts"

/** `/`, or Ctrl+K and Cmd+K, as on GitHub */
const isFocusKey = (event: KeyboardEvent): boolean =>
  (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey) ||
  (event.key === "k" && (event.ctrlKey || event.metaKey) && !event.altKey)

/**
 * Combobox of every page, in the picker's groups, that shows the current page
 * and goes to the page the user picks. `/` or Ctrl+K focuses it, outside a
 * text field.
 */
const PagePicker: FC = () => {
  const pages = usePageMetas()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  // The kit's Combobox takes no ref. The wrapper finds its input
  const ref = useRef<HTMLDivElement>(null)

  const groups = useMemo<ComboboxGroup[]>(() => {
    const ids = Object.keys(PAGE_GROUP).filter(isRouteId)

    return GROUP_LABELS.map(label => ({
      label,
      items: ids
        .filter(id => PAGE_GROUP[id] === label)
        .map(id => ({ value: ROUTES[id], label: pages[id].title })),
    }))
  }, [pages])

  useShortcut(isFocusKey, () => {
    ref.current?.querySelector("input")?.focus()
  })

  return (
    <div ref={ref} className={css["base"]}>
      <Combobox
        className={css["field"]}
        aria-label="Page"
        groups={groups}
        value={pathname}
        placeholder="Search pages"
        hasPopupBorder={false}
        onChange={path => {
          void navigate(path)
        }}
      />
    </div>
  )
}

export { PagePicker }
