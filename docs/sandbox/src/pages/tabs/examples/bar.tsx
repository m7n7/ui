import { Tabs } from "@asd14/ui"
import type { FC } from "react"

const Bar: FC = () => (
  <Tabs
    variant="bar"
    aria-label="Settings"
    tabs={[
      { value: "one", label: "One", content: <p>The first panel.</p> },
      { value: "two", label: "Two", content: <p>The second panel.</p> },
    ]}
  />
)

export { Bar }
