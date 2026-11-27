import { Tabs as BaseTabs } from "@base-ui/react/tabs"
import type { ReactNode } from "react"

import css from "./tabs.module.css"
import { cn } from "../../utils/cn.js"

type TabsItem<TValue extends string = string> = {
  /** Key of the tab, unique in the list */
  value: TValue
  /** The tab's label, eg. text, or an icon and text */
  label: ReactNode
  /** The panel, shown while the tab is selected */
  content: ReactNode
  /**
   * Whether the user cannot select the tab
   *
   * @default false
   */
  disabled?: boolean
}

type TabsVariant = "line" | "bar"

type TabsProps<TValue extends string = string> = {
  "className"?: string
  /** Name of the tab row, for screen readers */
  "aria-label": string
  /** The tabs, in order */
  "tabs": TabsItem<TValue>[]
  /** The selected tab. Pass it with `onChange` */
  "value"?: TValue
  /** The selected tab at first, when Tabs keeps its own state. Defaults to the first tab */
  "defaultValue"?: TValue
  /** Tabs calls it with the new value when the user selects a tab */
  "onChange"?: (value: TValue) => void
  /** Shows at the end of the tab row, eg. a `Button` */
  "toolbar"?: ReactNode
  /**
   * How the tab row stands apart from the panel:
   *
   * - `line`: a line under the row, and a dimmer fill under the selected tab
   *   down to it. The panel starts under the line's row
   * - `bar`: the row gets its own background, as Box's `bar` title. The panel
   *   starts right under it
   *
   * @default "line"
   */
  "variant"?: TabsVariant
  /**
   * Whether the tabs sit on a Box's fill, so the text of the selected tab
   * takes that fill
   *
   * @default false
   */
  // eslint-disable-next-line react/boolean-prop-naming -- the rule cannot read a quoted key
  "isInBox"?: boolean
}

/**
 * Row of tabs over one panel. The selected tab takes the fill of a Box's
 * `reverse` title. A line or a bar sets the row apart from the panel, see
 * `variant`. Base UI owns the arrow keys, the focus and the ARIA.
 * `value` and `onChange` take the type of the tabs' values, eg. a `ThemeName`,
 * so the caller needs no cast.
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
const Tabs = <TValue extends string = string>({
  className,
  "aria-label": ariaLabel,
  tabs,
  value,
  defaultValue,
  onChange,
  toolbar,
  variant = "line",
  isInBox = false,
}: TabsProps<TValue>) => (
  <BaseTabs.Root
    className={cn(
      "font-mono",
      css[`variant-${variant}`],
      isInBox && css["is-in-box"],
      className
    )}
    value={value}
    defaultValue={
      value === undefined ? (defaultValue ?? tabs[0]?.value) : undefined
    }
    // The value of the tab Base UI selected, as the caller typed it
    onValueChange={next => {
      const tab = tabs.find(item => item.value === next)

      if (tab) {
        onChange?.(tab.value)
      }
    }}>
    <div className={css["row"]}>
      <BaseTabs.List
        className={css["list"]}
        aria-label={ariaLabel}
        activateOnFocus={true}>
        {tabs.map(tab => (
          <BaseTabs.Tab
            key={tab.value}
            className={cn(css["tab"], variant === "line" && "pxb-1-top")}
            value={tab.value}
            disabled={tab.disabled}>
            {tab.label}
          </BaseTabs.Tab>
        ))}
        {variant === "line" && (
          <BaseTabs.Indicator className={css["indicator"]} />
        )}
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
export type { TabsItem, TabsProps, TabsVariant }
