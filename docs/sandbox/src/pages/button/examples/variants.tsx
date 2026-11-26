import { Button } from "@asd14/ui"
import type { FC } from "react"

const Variants: FC = () => (
  <div className="flex flex-wrap gap-2">
    <Button variant="solid">Solid</Button>
    <Button variant="secondary">Secondary</Button>
    <Button variant="input">Input</Button>
    <Button variant="ghost">Ghost</Button>
    <Button variant="link">Link</Button>
  </div>
)

export { Variants }
