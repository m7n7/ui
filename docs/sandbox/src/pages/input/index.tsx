import { Input, Label } from "@asd14/ui"
import { Example } from "@self/features/example/index.tsx"
import { ComponentTokens } from "@self/ui/component-tokens/index.tsx"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import { findCommentSummary } from "@self/utils/source.ts"
import { useState } from "react"
import type { FC } from "react"

import { META } from "./meta.ts"
import inputCss from "../../../../../src/ui/input/input.module.css?raw"
import inputSource from "../../../../../src/ui/input/input.tsx?raw"

const INPUT_SUMMARY = findCommentSummary(inputSource, "Input")

const ControlledInput: FC = () => {
  const [name, setName] = useState("Person")

  return (
    <div className="grid gap-1 max-width-sm font-mono">
      <div>
        <Label htmlFor="input-controlled-name">Class name</Label>
        <Input
          id="input-controlled-name"
          value={name}
          onChange={event => {
            setName(event.target.value)
          }}
        />
      </div>
      <span>{`${name.length} glyphs, ${name.length} columns`}</span>
    </div>
  )
}

const InputPage: FC = () => (
  <>
    <PageHeader title={META.title}>
      <InlineCode text={INPUT_SUMMARY} />
    </PageHeader>
    <ComponentTokens modules={[inputCss]} />
    <Example
      title="States"
      description="Each `Label` sits one row above its input, with no row between."
      code={`
<Label htmlFor="empty">Empty</Label>
<Input id="empty" placeholder="Person" />

<Label htmlFor="invalid">Invalid</Label>
<Input id="invalid" defaultValue="2 Persons" aria-invalid={true} />

<Label htmlFor="disabled">Disabled</Label>
<Input id="disabled" defaultValue="Thing" disabled={true} />
`}>
      <div className="grid gap-1 max-width-sm">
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
          <Input
            id="input-states-disabled"
            defaultValue="Thing"
            disabled={true}
          />
        </div>
      </div>
    </Example>
    <Example
      title="Controlled"
      description="Each glyph takes one column, so the count of glyphs is the width."
      code={`
const [name, setName] = useState("Person")

<Label htmlFor="name">Class name</Label>
<Input
  id="name"
  value={name}
  onChange={event => setName(event.target.value)}
/>
`}>
      <ControlledInput />
    </Example>
    {/* The label around the input names it */}
    <Example
      title="Plain input"
      description="The plain elements take the look of `Label` and `Input` from the global styles."
      code={`
<label>
  Empty
  <input placeholder="Person" />
</label>
<label>
  Disabled
  <input defaultValue="Thing" disabled={true} />
</label>
`}>
      <div className="grid gap-1 max-width-sm">
        <label>
          Empty
          <input placeholder="Person" />
        </label>
        <label>
          Disabled
          <input defaultValue="Thing" disabled={true} />
        </label>
      </div>
    </Example>
  </>
)

export { InputPage }
