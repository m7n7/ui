import { Button, Tabs } from "@asd14/ui"
import { Example } from "@self/features/example/index.tsx"
import { ComponentTokens } from "@self/ui/component-tokens/index.tsx"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import { findCommentSummary } from "@self/utils/source.ts"
import { useState } from "react"
import type { FC } from "react"

import { META } from "./meta.ts"
import tabsCss from "../../../../../src/ui/tabs/tabs.module.css?raw"
import tabsSource from "../../../../../src/ui/tabs/tabs.tsx?raw"

const TABS_SUMMARY = findCommentSummary(tabsSource, "Tabs")

const SETTINGS_TABS = [
  { value: "theme", label: "Theme", content: <p>Pick a color scheme.</p> },
  { value: "grid", label: "Grid", content: <p>Cells are 8×16px.</p> },
]

const ControlledTabs: FC = () => {
  const [value, setValue] = useState("grid")

  return (
    <div className="grid gap-1 font-mono">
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

const TabsPage: FC = () => (
  <>
    <PageHeader title={META.title}>
      <InlineCode text={TABS_SUMMARY} />
    </PageHeader>
    <ComponentTokens modules={[tabsCss]} />
    <Example
      title="Uncontrolled"
      description="Tabs keeps the selected tab. `defaultValue` picks the first one."
      code={`
<Tabs
  aria-label="Settings"
  defaultValue="theme"
  tabs={[
    { value: "theme", label: "Theme", content: <p>Pick a color scheme.</p> },
    { value: "grid", label: "Grid", content: <p>Cells are 8×16px.</p> },
  ]}
/>
`}>
      <Tabs aria-label="Settings" defaultValue="theme" tabs={SETTINGS_TABS} />
    </Example>
    <Example
      title="Controlled"
      description="Pass `value` with `onChange`, and the text below follows the tab."
      code={`
const [value, setValue] = useState("grid")

<Tabs
  aria-label="Settings"
  value={value}
  onChange={setValue}
  tabs={tabs}
/>
`}>
      <ControlledTabs />
    </Example>
    <Example
      title="With a toolbar"
      description="`toolbar` shows at the end of the tab row."
      code={`
<Tabs
  aria-label="Snippet"
  tabs={tabs}
  toolbar={
    <Button size="inline" variant="ghost">
      Copy
    </Button>
  }
/>
`}>
      <Tabs
        aria-label="Snippet"
        tabs={SETTINGS_TABS}
        toolbar={
          <Button size="inline" variant="ghost">
            Copy
          </Button>
        }
      />
    </Example>
  </>
)

export { TabsPage }
