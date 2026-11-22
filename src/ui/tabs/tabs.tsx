import { Tabs as BaseTabs } from "@base-ui/react/tabs"
import type { FC, ReactNode } from "react"

import css from "./tabs.module.css"
import { cn } from "../../utils/cn.js"

type TabsItem = {
  /** Key of the tab, unique in the list */
  value: string
  /** Text of the tab */
  label: string
  /** The panel, shown while the tab is selected */
  content: ReactNode
}

type TabsProps = {
  "className"?: string
  /** Name of the tab row, for screen readers */
  "aria-label": string
  /** The tabs, in order */
  "tabs": TabsItem[]
  /** The selected tab. Pass it with `onChange` */
  "value"?: string
  /** The selected tab at first, when Tabs keeps its own state. Defaults to the first tab */
  "defaultValue"?: string
  /** Tabs calls it with the new value when the user selects a tab */
  "onChange"?: (value: string) => void
  /** Shows at the end of the tab row, eg. a `Button` */
  "toolbar"?: ReactNode
}

/**
 * Row of tabs over one panel, with a line between them. The selected tab takes
 * the fill of a Box's `reverse` title. Base UI owns the arrow keys, the focus and the ARIA.
 *
 * @example
 * <Tabs
 *   aria-label="Settings"
 *   defaultValue="theme"
 *   tabs={[
 *     { value: "theme", label: "Theme", content: <ThemeFields /> },
 *     { value: "grid", label: "Grid", content: <GridFields /> },
 *   ]}
 * />
 */
const Tabs: FC<TabsProps> = ({
  className,
  "aria-label": ariaLabel,
  tabs,
  value,
  defaultValue,
  onChange,
  toolbar,
}) => (
  <BaseTabs.Root
    className={cn("font-mono", className)}
    value={value}
    defaultValue={
      value === undefined ? (defaultValue ?? tabs[0]?.value) : undefined
    }
    onValueChange={next => onChange?.(String(next))}>
    <div className={css["row"]}>
      <BaseTabs.List
        className={css["list"]}
        aria-label={ariaLabel}
        activateOnFocus={true}>
        {tabs.map(tab => (
          <BaseTabs.Tab
            key={tab.value}
            className={css["tab"]}
            value={tab.value}>
            {tab.label}
          </BaseTabs.Tab>
        ))}
      </BaseTabs.List>
      {toolbar === undefined ? undefined : (
        <div className={css["toolbar"]}>{toolbar}</div>
      )}
    </div>
    {tabs.map(tab => (
      <BaseTabs.Panel
        key={tab.value}
        className={css["panel"]}
        value={tab.value}>
        {tab.content}
      </BaseTabs.Panel>
    ))}
  </BaseTabs.Root>
)

Tabs.displayName = "ASD14Tabs"

export { Tabs }
export type { TabsItem, TabsProps }
