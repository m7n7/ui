import { Button, Checkbox, Combobox, Field, FieldGroup, Input } from "@asd14/ui"
import { Example } from "@self/features/example/index.tsx"
import { ComponentTokens } from "@self/ui/component-tokens/index.tsx"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import { findCommentSummary } from "@self/utils/source.ts"
import { useState } from "react"
import type { FC } from "react"

import { META } from "./meta.ts"
import fieldGroupCss from "../../../../../src/ui/field/field-group.module.css?raw"
import fieldCss from "../../../../../src/ui/field/field.module.css?raw"
import fieldSource from "../../../../../src/ui/field/field.tsx?raw"

const FIELD_SUMMARY = findCommentSummary(fieldSource, "Field")

// Checks the email on each change, so the error shows as the user types
const CheckedField: FC = () => {
  const [email, setEmail] = useState("ada@")
  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  return (
    <Field
      className="max-width-sm"
      label="Email"
      error={isValid ? undefined : "Type an email, eg. ada@example.com"}>
      <Input
        type="email"
        value={email}
        onChange={event => {
          setEmail(event.target.value)
        }}
      />
    </Field>
  )
}

const ComboboxField: FC = () => {
  const [font, setFont] = useState<string | undefined>("fira-code")

  return (
    <Field
      className="max-width-sm"
      label="Text font"
      description="The font of the UI and the prose">
      <Combobox
        groups={[
          {
            items: [
              { value: "jetbrains-mono", label: "JetBrains Mono" },
              { value: "fira-code", label: "Fira Code" },
            ],
          },
        ]}
        value={font}
        onChange={setFont}
      />
    </Field>
  )
}

const FieldPage: FC = () => (
  <>
    <PageHeader title={META.title}>
      <InlineCode text={FIELD_SUMMARY} />
    </PageHeader>
    <ComponentTokens modules={[fieldCss, fieldGroupCss]} />
    <Example
      title="States"
      description="The name sits on the row above the control, the description or the error on the row under it."
      code={`
<Field label="Name">
  <Input placeholder="Person" />
</Field>
<Field label="Class" description="A noun, in the singular">
  <Input defaultValue="Organization" />
</Field>
<Field label="Version" error="Type a version, eg. 1.0.0">
  <Input defaultValue="1.0" />
</Field>
`}>
      <div className="grid gap-2 max-width-sm">
        <Field label="Name">
          <Input placeholder="Person" />
        </Field>
        <Field label="Class" description="A noun, in the singular">
          <Input defaultValue="Organization" />
        </Field>
        <Field label="Version" error="Type a version, eg. 1.0.0">
          <Input defaultValue="1.0" />
        </Field>
      </div>
    </Example>
    <Example
      title="Checked as the user types"
      description="Pass `error` while the value is wrong. The control turns red, and screen readers read the error after its name."
      code={`
const [email, setEmail] = useState("ada@")
const isValid = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)

<Field
  label="Email"
  error={isValid ? undefined : "Type an email, eg. ada@example.com"}>
  <Input
    type="email"
    value={email}
    onChange={event => setEmail(event.target.value)}
  />
</Field>
`}>
      <CheckedField />
    </Example>
    <Example
      title="With a Combobox"
      description="A `Field` names any Base UI control of the kit, eg. a `Combobox`."
      code={`
const [font, setFont] = useState<string | undefined>("fira-code")

<Field label="Text font" description="The font of the UI and the prose">
  <Combobox
    groups={[
      {
        items: [
          { value: "jetbrains-mono", label: "JetBrains Mono" },
          { value: "fira-code", label: "Fira Code" },
        ],
      },
    ]}
    value={font}
    onChange={setFont}
  />
</Field>
`}>
      <ComboboxField />
    </Example>
    <Example
      title="Vertical group"
      description="A `FieldGroup` puts its Fields one row apart. Each name sits above its control."
      code={`
<FieldGroup>
  <Field label="Name">
    <Input placeholder="Person" />
  </Field>
  <Field label="Class" description="A noun, in the singular">
    <Input defaultValue="Organization" />
  </Field>
  <Checkbox>Abstract</Checkbox>
</FieldGroup>
`}>
      <FieldGroup className="max-width-sm">
        <Field label="Name">
          <Input placeholder="Person" />
        </Field>
        <Field label="Class" description="A noun, in the singular">
          <Input defaultValue="Organization" />
        </Field>
        <Checkbox>Abstract</Checkbox>
      </FieldGroup>
    </Example>
    <Example
      title="Horizontal group"
      description="With `orientation` set to `horizontal`, it puts each name left of its control, in one column as wide as the longest name. A row that is not a Field sits under the controls."
      code={`
<FieldGroup orientation="horizontal">
  <Field label="Name">
    <Input placeholder="Person" />
  </Field>
  <Field label="Parent class">
    <Input defaultValue="Agent" />
  </Field>
  <Checkbox>Abstract</Checkbox>
  <Button type="submit">Save</Button>
</FieldGroup>
`}>
      <FieldGroup className="max-width-md" orientation="horizontal">
        <Field label="Name">
          <Input placeholder="Person" />
        </Field>
        <Field label="Class" description="A noun, in the singular">
          <Input defaultValue="Organization" />
        </Field>
        <Field label="Parent class">
          <Input defaultValue="Agent" />
        </Field>
        <Checkbox>Abstract</Checkbox>
        <div className="flex flex-wrap items-center gap-1">
          <Button type="submit">Save</Button>
          <Button variant="outline">Cancel</Button>
        </div>
      </FieldGroup>
    </Example>
    <Example
      title="Error in place of the description"
      description="The error takes the description's row, so the Field keeps its height. Write the error to say how to fix the value."
      code={`
<FieldGroup orientation="horizontal">
  <Field label="Version" description="Major, minor and patch">
    <Input defaultValue="1.0.0" />
  </Field>
  <Field
    label="Next version"
    description="Major, minor and patch"
    error="Type a version, eg. 1.1.0">
    <Input defaultValue="1.1" />
  </Field>
</FieldGroup>
`}>
      <FieldGroup className="max-width-md" orientation="horizontal">
        <Field label="Version" description="Major, minor and patch">
          <Input defaultValue="1.0.0" />
        </Field>
        <Field
          label="Next version"
          description="Major, minor and patch"
          error="Type a version, eg. 1.1.0">
          <Input defaultValue="1.1" />
        </Field>
      </FieldGroup>
    </Example>
    <Example
      title="Narrow group"
      description="Under 40 columns, a horizontal group puts each name above its control again."
      code={`
<div style={{ width: "40ch" }}>
  <FieldGroup orientation="horizontal">
    <Field label="Name">
      <Input placeholder="Person" />
    </Field>
    <Checkbox>Abstract</Checkbox>
  </FieldGroup>
</div>
`}>
      <div className="grid grid-cols-3 gap-2">
        <FieldGroup orientation="horizontal">
          <Field label="Name">
            <Input placeholder="Person" />
          </Field>
          <Field label="Class" description="A noun, in the singular">
            <Input defaultValue="Organization" />
          </Field>
          <Checkbox>Abstract</Checkbox>
        </FieldGroup>
      </div>
    </Example>
  </>
)

export { FieldPage }
