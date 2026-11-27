import { Button, Checkbox } from "@asd14/ui"
import type { FC } from "react"

import css from "./index.module.css"
import { useSettings } from "../../hook.ts"

/**
 * The Grid checkbox, which draws the grid over the content, and the button that
 * opens the Settings dialog, with its key.
 */
const ViewControls: FC = () => {
  const [{ isGridShown }, { setIsGridShown, setIsDialogOpen }] = useSettings()

  return (
    <div className={css["base"]}>
      <Checkbox isChecked={isGridShown} onChange={setIsGridShown}>
        Grid
      </Checkbox>
      <Button
        variant="ghost"
        size="sm"
        aria-keyshortcuts="? F1"
        onClick={() => {
          setIsDialogOpen(true)
        }}>
        Settings
        {/* The key is a hint to the eye. `aria-keyshortcuts` names it to
            screen readers */}
        <kbd className={css["key"]} aria-hidden="true">
          ?
        </kbd>
      </Button>
    </div>
  )
}

export { ViewControls }
