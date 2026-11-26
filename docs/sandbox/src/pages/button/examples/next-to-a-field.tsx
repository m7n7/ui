import { Button, Input } from "@asd14/ui"
import type { FC } from "react"

const NextToAField: FC = () => (
  <div className="flex gap-1">
    <Input className="flex-1" aria-label="Folder" defaultValue="~/notes" />
    <Button variant="input">Browse</Button>
  </div>
)

export { NextToAField }
