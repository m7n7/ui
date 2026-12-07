import { Tabs } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const TABS = [
  { value: "one", label: "One", content: <p>The first panel.</p> },
  { value: "two", label: "Two", content: <p>The second panel.</p> },
]

const Sizes: FC = () => {
  const [smallTab, setSmallTab] = useState("one")
  const [mediumTab, setMediumTab] = useState("one")
  const [largeTab, setLargeTab] = useState("one")

  return (
    <div className="stack-2">
      <Tabs
        aria-label="Small"
        size="sm"
        tabs={TABS}
        value={smallTab}
        onChange={setSmallTab}
      />
      <Tabs
        aria-label="Medium"
        size="md"
        tabs={TABS}
        value={mediumTab}
        onChange={setMediumTab}
      />
      <Tabs
        aria-label="Large"
        size="lg"
        tabs={TABS}
        value={largeTab}
        onChange={setLargeTab}
      />
    </div>
  )
}

export { Sizes }
