import { Combobox } from "@asd14/ui"
import type { ComboboxGroup } from "@asd14/ui"
import { useShortcuts } from "@asd14/ui/hooks"
import { GROUP_LABELS } from "@self/utils/page-meta.ts"
import { useMemo, useRef } from "react"
import type { FC } from "react"
import { useLocation, useNavigate } from "react-router"

import css from "./index.module.css"
import { usePageMetas } from "../../hook.ts"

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
    const metas = Object.values(pages)

    return GROUP_LABELS.map(label => ({
      label,
      items: metas
        .filter(meta => meta.group === label)
        .map(meta => ({ value: meta.path, label: meta.title })),
    }))
  }, [pages])

  // `/`, or Ctrl+K and Cmd+K, as on GitHub
  useShortcuts({
    "/,ctrl+k,meta+k": () => {
      ref.current?.querySelector("input")?.focus()
    },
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
