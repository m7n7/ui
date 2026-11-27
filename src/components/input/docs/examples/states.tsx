import { Input, Label } from "@asd14/ui"
import type { FC } from "react"

const States: FC = () => (
  <div className="stack-1 max-width-sm">
    <div>
      <Label htmlFor="input-states-empty">Empty</Label>
      <Input id="input-states-empty" placeholder="Person" />
    </div>
    <div>
      <Label htmlFor="input-states-filled">Filled</Label>
      <Input id="input-states-filled" defaultValue="Organization" />
    </div>
    <div>
      <Label htmlFor="input-states-invalid">Invalid</Label>
      <Input
        id="input-states-invalid"
        defaultValue="2 Persons"
        aria-invalid={true}
      />
    </div>
    <div>
      <Label htmlFor="input-states-disabled">Disabled</Label>
      <Input id="input-states-disabled" defaultValue="Thing" disabled={true} />
    </div>
  </div>
)

export { States }
