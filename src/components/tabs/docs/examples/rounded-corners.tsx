import { Tabs } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const RoundedCorners: FC = () => {
  const [tab, setTab] = useState("one")

  return (
    <Tabs
      value={tab}
      onChange={setTab}
      aria-label="Settings"
      hasRoundedCorners={true}
      tabs={[
        { value: "one", label: "One", content: <p>The first panel.</p> },
        { value: "two", label: "Two", content: <p>The second panel.</p> },
      ]}
    />
  )
}

export { RoundedCorners }
