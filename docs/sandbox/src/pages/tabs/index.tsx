import { Button, Heading, Tabs } from "@asd14/ui"
import { ComponentHeader } from "@self/ui/component-header/index.tsx"
import { ComponentTokens } from "@self/ui/component-tokens/index.tsx"
import type { FC } from "react"

import { META } from "./meta.ts"
import { ControlledTabs } from "./ui/controlled-tabs/index.tsx"
import { Sample } from "./ui/sample/index.tsx"
import { SETTINGS_TABS } from "./ui/settings-tabs/index.tsx"
import tabsCss from "../../../../../src/components/tabs/tabs.module.css?raw"
import tabsSource from "../../../../../src/components/tabs/tabs.tsx?raw"

const VARIANT_TABS = [
  { value: "one", label: "One", content: "1" },
  { value: "two", label: "Two", content: "2" },
]

const TABS_CODE = `
const tabs = [
  { value: "one", label: "One", content: "1" },
  { value: "two", label: "Two", content: "2" },
]
`

const TabsPage: FC = () => (
  <>
    <ComponentHeader title={META.title} source={tabsSource} />

    <Heading level={2}>Variants</Heading>
    <Heading level={3}>line</Heading>
    <p>
      A line under the row, and a dimmer fill under the selected tab. The
      default.
    </p>
    <Sample
      code={`
${TABS_CODE}
<Tabs aria-label="Settings" tabs={tabs} />
`}>
      <Tabs aria-label="Settings" tabs={VARIANT_TABS} />
    </Sample>

    <Heading level={3}>bar</Heading>
    <p>
      The row gets its own background, as Box&apos;s <code>bar</code> title
      does.
    </p>
    <Sample
      code={`
${TABS_CODE}
<Tabs
  variant="bar"
  aria-label="Settings"
  tabs={tabs}
/>
`}>
      <Tabs variant="bar" aria-label="Settings" tabs={VARIANT_TABS} />
    </Sample>

    <Heading level={2}>Uncontrolled</Heading>
    <p>
      Tabs keeps the selected tab. <code>defaultValue</code> picks the first
      one.
    </p>
    <Sample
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
    </Sample>

    <Heading level={2}>Controlled</Heading>
    <p>
      Pass <code>value</code> with <code>onChange</code>, and the text below
      follows the tab.
    </p>
    <Sample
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
    </Sample>

    <Heading level={2}>With a toolbar</Heading>
    <p>
      <code>toolbar</code> shows at the end of the tab row.
    </p>
    <Sample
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
    </Sample>

    <ComponentTokens modules={[tabsCss]} />
  </>
)

export { TabsPage }
