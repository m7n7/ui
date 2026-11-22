import { Combobox } from "@asd14/ui"
import type { ComboboxGroup } from "@asd14/ui"
import { Example } from "@self/features/example/index.tsx"
import { ComponentTokens } from "@self/ui/component-tokens/index.tsx"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import { findCommentSummary } from "@self/utils/source.ts"
import { useState } from "react"
import type { FC } from "react"

import { META } from "./meta.ts"
import comboboxCss from "../../../../../src/ui/combobox/combobox.module.css?raw"
import comboboxSource from "../../../../../src/ui/combobox/combobox.tsx?raw"

const COMBOBOX_SUMMARY = findCommentSummary(comboboxSource, "Combobox")

const ONTOLOGY_GROUPS: readonly ComboboxGroup[] = [
  {
    label: "Classes",
    items: [
      { value: "agent", label: "Agent" },
      { value: "organization", label: "Organization" },
      { value: "person", label: "Person" },
      { value: "place", label: "Place" },
    ],
  },
  {
    label: "Properties",
    items: [
      { value: "has-member", label: "hasMember" },
      { value: "has-name", label: "hasName" },
      { value: "located-in", label: "locatedIn" },
    ],
  },
]

const KIT_GROUPS: readonly ComboboxGroup[] = [
  {
    label: "Forms",
    items: [
      { value: "button", label: "Button" },
      { value: "checkbox", label: "Checkbox" },
      { value: "combobox", label: "Combobox" },
    ],
  },
  {
    label: "Content",
    items: [
      { value: "callout", label: "Callout" },
      { value: "code-block", label: "CodeBlock" },
      { value: "table", label: "Table" },
    ],
  },
]

/** One group with no label, for a flat list */
const FONT_GROUPS: readonly ComboboxGroup[] = [
  {
    items: [
      { value: "gohu", label: "Gohu" },
      { value: "jetbrains-mono", label: "JetBrains Mono" },
    ],
  },
]

type ControlledComboboxProps = {
  label: string
  groups: readonly ComboboxGroup[]
  initialValue?: string
  placeholder?: string
  hasPopupBorder?: boolean
}

/** A Combobox that keeps its pick, and a line under it that names the pick */
const ControlledCombobox: FC<ControlledComboboxProps> = ({
  label,
  groups,
  initialValue,
  placeholder,
  hasPopupBorder,
}) => {
  const [value, setValue] = useState(initialValue)

  return (
    <div className="grid gap-1 max-width-sm font-mono">
      <Combobox
        aria-label={label}
        groups={groups}
        value={value}
        onChange={setValue}
        placeholder={placeholder}
        hasPopupBorder={hasPopupBorder}
      />
      <span>{value === undefined ? "Picked none" : `Picked ${value}`}</span>
    </div>
  )
}

const ComboboxPage: FC = () => (
  <>
    <PageHeader title={META.title}>
      <InlineCode text={COMBOBOX_SUMMARY} />
    </PageHeader>
    <ComponentTokens modules={[comboboxCss]} />
    <Example
      title="Grouped items"
      description="An empty query lists each group under its label, in the order of `groups`. ↓ or a click on the arrow opens the list."
      code={`
const [value, setValue] = useState<string>()

<Combobox
  aria-label="Term"
  placeholder="Search terms"
  groups={[
    {
      label: "Classes",
      items: [
        { value: "agent", label: "Agent" },
        { value: "person", label: "Person" },
      ],
    },
    {
      label: "Properties",
      items: [{ value: "has-name", label: "hasName" }],
    },
  ]}
  value={value}
  onChange={setValue}
/>
`}>
      <ControlledCombobox
        label="Term"
        groups={ONTOLOGY_GROUPS}
        placeholder="Search terms"
      />
    </Example>
    <Example
      title="Fuzzy ranking"
      description="Type `cb`: `CodeBlock` ranks first, as both letters start a word in it. `Combobox` and `Checkbox` follow, each with its group on the right."
      code={`
const [value, setValue] = useState<string>()

<Combobox
  aria-label="Component"
  placeholder="Search components"
  groups={[
    {
      label: "Forms",
      items: [
        { value: "checkbox", label: "Checkbox" },
        { value: "combobox", label: "Combobox" },
      ],
    },
    {
      label: "Content",
      items: [{ value: "code-block", label: "CodeBlock" }],
    },
  ]}
  value={value}
  onChange={setValue}
/>
`}>
      <ControlledCombobox
        label="Component"
        groups={KIT_GROUPS}
        placeholder="Search components"
      />
    </Example>
    <Example
      title="Picked value"
      description="`value` shows the item's label in the input. Focus selects it, so typing replaces it. Esc puts it back, and a second Esc leaves the input."
      code={`
const [value, setValue] = useState<string | undefined>("person")

<Combobox
  aria-label="Class"
  groups={[
    {
      label: "Classes",
      items: [
        { value: "agent", label: "Agent" },
        { value: "person", label: "Person" },
      ],
    },
  ]}
  value={value}
  onChange={setValue}
/>
`}>
      <ControlledCombobox
        label="Class"
        groups={ONTOLOGY_GROUPS}
        initialValue="person"
      />
    </Example>
    <Example
      title="Flat list"
      description="One group with no `label` lists its items with no name above them."
      code={`
const [value, setValue] = useState<string | undefined>("gohu")

<Combobox
  aria-label="Font"
  groups={[
    {
      items: [
        { value: "gohu", label: "Gohu" },
        { value: "jetbrains-mono", label: "JetBrains Mono" },
      ],
    },
  ]}
  value={value}
  onChange={setValue}
/>
`}>
      <ControlledCombobox
        label="Font"
        groups={FONT_GROUPS}
        initialValue="gohu"
      />
    </Example>
    <Example
      title="Without the border"
      description="`hasPopupBorder={false}` draws the list with its fill and shadow only. Use it where the list opens next to lines of its own, eg. a table."
      code={`
const [value, setValue] = useState<string>()

<Combobox
  aria-label="Term"
  hasPopupBorder={false}
  groups={[
    {
      items: [
        { value: "agent", label: "Agent" },
        { value: "person", label: "Person" },
      ],
    },
  ]}
  value={value}
  onChange={setValue}
/>
`}>
      <ControlledCombobox
        label="Term, no border"
        groups={ONTOLOGY_GROUPS}
        placeholder="Search terms"
        hasPopupBorder={false}
      />
    </Example>
  </>
)

export { ComboboxPage }
