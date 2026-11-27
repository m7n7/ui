import { Heading } from "@asd14/ui"
import { ComponentHeader } from "@self/ui/component-header/index.tsx"
import { ComponentTokens } from "@self/ui/component-tokens/index.tsx"
import type { FC } from "react"

import { Bar } from "./examples/bar.tsx"
import barCode from "./examples/bar.tsx?raw"
import { Controlled } from "./examples/controlled.tsx"
import controlledCode from "./examples/controlled.tsx?raw"
import { DisabledTab } from "./examples/disabled-tab.tsx"
import disabledTabCode from "./examples/disabled-tab.tsx?raw"
import { IconLabels } from "./examples/icon-labels.tsx"
import iconLabelsCode from "./examples/icon-labels.tsx?raw"
import { Line } from "./examples/line.tsx"
import lineCode from "./examples/line.tsx?raw"
import { Toolbar } from "./examples/toolbar.tsx"
import toolbarCode from "./examples/toolbar.tsx?raw"
import { Uncontrolled } from "./examples/uncontrolled.tsx"
import uncontrolledCode from "./examples/uncontrolled.tsx?raw"
import { META } from "./meta.ts"
import { Sample } from "./ui/sample/index.tsx"
import tabsCss from "../../../../../src/components/tabs/tabs.module.css?raw"
import tabsSource from "../../../../../src/components/tabs/tabs.tsx?raw"

const TabsPage: FC = () => (
  <>
    <ComponentHeader title={META.title} source={tabsSource} />

    <Heading level={2}>Variants</Heading>
    <p>
      <code>variant</code> sets how the tab row stands apart from the panel.
    </p>
    <Heading level={3}>line</Heading>
    <p>
      A line under the row, and a dimmer fill under the selected tab, down to
      the line. The default.
    </p>
    <Sample code={lineCode}>
      <Line />
    </Sample>

    <Heading level={3}>bar</Heading>
    <p>
      The row gets its own fill, as Box&apos;s <code>bar</code> title does.
    </p>
    <Sample code={barCode}>
      <Bar />
    </Sample>

    <Heading level={2}>Uncontrolled</Heading>
    <p>
      <code>defaultValue</code> selects a tab at first, and Tabs keeps its own
      state. Without it, the first tab opens.
    </p>
    <Sample code={uncontrolledCode}>
      <Uncontrolled />
    </Sample>

    <Heading level={2}>Controlled</Heading>
    <p>
      <code>value</code> with <code>onChange</code> keeps the selected tab in
      the parent. The line below follows it.
    </p>
    <Sample code={controlledCode}>
      <Controlled />
    </Sample>

    <Heading level={2}>Icon labels</Heading>
    <p>
      A tab&apos;s <code>label</code> takes any content, eg. an icon and its
      text.
    </p>
    <Sample code={iconLabelsCode}>
      <IconLabels />
    </Sample>

    <Heading level={2}>Disabled tab</Heading>
    <p>
      <code>disabled</code> on a tab dims it, and the user cannot select it.
    </p>
    <Sample code={disabledTabCode}>
      <DisabledTab />
    </Sample>

    <Heading level={2}>Toolbar</Heading>
    <p>
      <code>toolbar</code> shows at the end of the tab row.
    </p>
    <Sample code={toolbarCode}>
      <Toolbar />
    </Sample>

    <ComponentTokens modules={[tabsCss]} />
  </>
)

export { TabsPage }
