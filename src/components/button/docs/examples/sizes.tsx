import { Button, GearIcon } from "@asd14/ui"
import type { FC } from "react"

const Sizes: FC = () => (
  <div className="flex flex-wrap items-center gap-2">
    <Button size="sm">Small</Button>
    <Button>Default</Button>
    <Button size="lg">Large</Button>
    <Button size="icon" aria-label="Settings">
      <GearIcon />
    </Button>
    <Button size="inline" variant="ghost">
      Inline
    </Button>
  </div>
)

export { Sizes }
