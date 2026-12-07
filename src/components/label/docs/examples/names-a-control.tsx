import { TextInput, Label, Textarea } from "@asd14/ui"
import type { FC } from "react"

const NamesAControl: FC = () => (
  <div className="stack-1 max-width-sm">
    <div>
      <Label htmlFor="label-names-name">Name</Label>
      <TextInput id="label-names-name" placeholder="Person" />
    </div>
    <div>
      <Label htmlFor="label-names-comment">Comment</Label>
      <Textarea id="label-names-comment" rows={2} />
    </div>
  </div>
)

export { NamesAControl }
