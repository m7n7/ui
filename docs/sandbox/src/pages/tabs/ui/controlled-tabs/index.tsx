import { Tabs } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

import { SETTINGS_TABS } from "../settings-tabs/index.tsx"

/**
 * Tabs the page controls, and a line under them that says which tab is
 * selected.
 *
 * @example
 * <ControlledTabs />
 */
const ControlledTabs: FC = () => {
  const [value, setValue] = useState("grid")

  return (
    <div className="stack-1 font-mono">
      <Tabs
        aria-label="Settings, controlled"
        value={value}
        onChange={setValue}
        tabs={SETTINGS_TABS}
      />
      <span>Selected: {value}</span>
    </div>
  )
}

export { ControlledTabs }
