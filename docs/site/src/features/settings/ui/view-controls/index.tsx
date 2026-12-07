import { Checkbox } from "@asd14/ui"
import type { FC } from "react"

import css from "./index.module.css"
import { useSettings } from "../../hook.ts"

/**
 * The Grid checkbox, which draws the grid over the content, and the Keyboard
 * layers checkbox, which outlines each layer. The key bar shows `?`, which
 * opens the Settings dialog.
 */
const ViewControls: FC = () => {
  const [
    { isGridShown, areLayersShown },
    { setIsGridShown, setAreLayersShown },
  ] = useSettings()

  return (
    <div className={css["base"]}>
      <Checkbox isChecked={isGridShown} onChange={setIsGridShown}>
        Grid
      </Checkbox>
      <Checkbox isChecked={areLayersShown} onChange={setAreLayersShown}>
        Keyboard layers
      </Checkbox>
    </div>
  )
}

export { ViewControls }
