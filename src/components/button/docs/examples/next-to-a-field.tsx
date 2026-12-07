import { Button, TextInput } from "@mtnt/ui"
import type { FC } from "react"

const NextToAField: FC = () => (
  <div className="flex gap-1">
    <TextInput className="flex-1" aria-label="Folder" defaultValue="~/notes" />
    <Button variant="input">Browse</Button>
  </div>
)

export { NextToAField }
