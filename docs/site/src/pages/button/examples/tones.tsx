import { Button } from "@asd14/ui"
import type { FC } from "react"

const Tones: FC = () => (
  <div className="stack-1">
    <div className="flex flex-wrap gap-2">
      <Button tone="accent">Accent</Button>
      <Button tone="success">Success</Button>
      <Button tone="warning">Warning</Button>
      <Button tone="error">Error</Button>
      <Button tone="info">Info</Button>
      <Button tone="important">Important</Button>
    </div>
    <div className="flex flex-wrap gap-2">
      <Button variant="link" tone="accent">
        Accent
      </Button>
      <Button variant="link" tone="success">
        Success
      </Button>
      <Button variant="link" tone="warning">
        Warning
      </Button>
      <Button variant="link" tone="error">
        Error
      </Button>
      <Button variant="link" tone="info">
        Info
      </Button>
      <Button variant="link" tone="important">
        Important
      </Button>
    </div>
  </div>
)

export { Tones }
