import { Label, Textarea } from "@asd14/ui"
import type { FC } from "react"

const PERSON_LINES = [
  "A person, alive or dead,",
  "real or imagined,",
  "with a name.",
].join("\n")

const Rows: FC = () => (
  <div className="stack-1 max-width-sm">
    <div>
      <Label htmlFor="textarea-rows-one">One row</Label>
      <Textarea id="textarea-rows-one" rows={1} placeholder="A label" />
    </div>
    <div>
      <Label htmlFor="textarea-rows-three">Three rows</Label>
      <Textarea id="textarea-rows-three" rows={3} defaultValue={PERSON_LINES} />
    </div>
    <div>
      <Label htmlFor="textarea-rows-disabled">Disabled</Label>
      <Textarea
        id="textarea-rows-disabled"
        rows={2}
        defaultValue="The root of every class."
        disabled={true}
      />
    </div>
  </div>
)

export { Rows }
