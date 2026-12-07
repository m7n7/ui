import { Button, SearchIcon } from "@asd14/ui"
import type { FC } from "react"

import css from "./index.module.css"
import { useNavigation } from "../../hook.ts"

/**
 * A button that opens the search of the pages, for a screen too narrow for the
 * sidebar, eg. a phone without a `/` key. It hides while the sidebar shows.
 *
 * @example
 * <PagesButton />
 */
const PagesButton: FC = () => {
  const [, { setIsSearchOpen }] = useNavigation()

  return (
    <Button
      className={css["base"]}
      variant="ghost"
      size="sm"
      aria-keyshortcuts="/"
      onClick={() => {
        setIsSearchOpen(true)
      }}>
      <SearchIcon /> Pages
    </Button>
  )
}

export { PagesButton }
