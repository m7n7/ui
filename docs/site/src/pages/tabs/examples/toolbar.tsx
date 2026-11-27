import { Button, Tabs } from "@asd14/ui"
import type { FC } from "react"

const Toolbar: FC = () => (
  <Tabs
    aria-label="Snippet"
    tabs={[
      { value: "tsx", label: "TSX", content: <p>The component.</p> },
      { value: "css", label: "CSS", content: <p>Its module.</p> },
    ]}
    toolbar={
      <Button size="inline" variant="ghost">
        Copy
      </Button>
    }
  />
)

export { Toolbar }
