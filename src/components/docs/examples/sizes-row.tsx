import { TextInput } from "@asd14/ui"
import type { FC } from "react"

const SizesRow: FC = () => (
  <div className="flex gap-1">
    <TextInput size="sm" aria-label="sm" defaultValue="Person" />
    <TextInput aria-label="md" defaultValue="Person" />
    <TextInput size="lg" aria-label="lg" defaultValue="Person" />
  </div>
)

export { SizesRow }
