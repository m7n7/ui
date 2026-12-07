import { Tabs } from "@asd14/ui"
import type { FC } from "react"

const TABS = [
  { value: "one", label: "One", content: <p>The first panel.</p> },
  { value: "two", label: "Two", content: <p>The second panel.</p> },
]

const Sizes: FC = () => (
  <div className="stack-2">
    <Tabs aria-label="Small" size="sm" tabs={TABS} />
    <Tabs aria-label="Medium" size="md" tabs={TABS} />
    <Tabs aria-label="Large" size="lg" tabs={TABS} />
  </div>
)

export { Sizes }
