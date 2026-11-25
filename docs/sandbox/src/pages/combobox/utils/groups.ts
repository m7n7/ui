import type { ComboboxGroup } from "@asd14/ui"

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

export { FONT_GROUPS, KIT_GROUPS, ONTOLOGY_GROUPS }
