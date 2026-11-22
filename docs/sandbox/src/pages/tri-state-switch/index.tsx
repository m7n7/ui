import { TriStateSwitch } from "@asd14/ui"
import { Example } from "@self/features/example/index.tsx"
import { ComponentTokens } from "@self/ui/component-tokens/index.tsx"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import { findCommentSummary } from "@self/utils/source.ts"
import { useState } from "react"
import type { FC } from "react"

import { META } from "./meta.ts"
import triStateSwitchCss from "../../../../../src/ui/tri-state-switch/tri-state-switch.module.css?raw"
import triStateSwitchSource from "../../../../../src/ui/tri-state-switch/tri-state-switch.tsx?raw"

const TRI_STATE_SWITCH_SUMMARY = findCommentSummary(
  triStateSwitchSource,
  "TriStateSwitch"
)

const TextSize: FC = () => {
  const [size, setSize] = useState<"sm" | "md" | "lg">("md")

  return (
    <TriStateSwitch
      label="Text size"
      options={[
        { value: "sm", label: "Small", icon: "S" },
        { value: "md", label: "Medium", icon: "M" },
        { value: "lg", label: "Large", icon: "L" },
      ]}
      value={size}
      onChange={setSize}
    />
  )
}

const TriStateSwitchPage: FC = () => (
  <>
    <PageHeader title={META.title}>
      <InlineCode text={TRI_STATE_SWITCH_SUMMARY} />
    </PageHeader>
    <ComponentTokens modules={[triStateSwitchCss]} />
    <Example
      title="Text size"
      description="A track with three positions, and a thumb that slides to the checked one."
      code={`
const [size, setSize] = useState<"sm" | "md" | "lg">("md")

<TriStateSwitch
  label="Text size"
  options={[
    { value: "sm", label: "Small", icon: "S" },
    { value: "md", label: "Medium", icon: "M" },
    { value: "lg", label: "Large", icon: "L" },
  ]}
  value={size}
  onChange={setSize}
/>
`}>
      <TextSize />
    </Example>
  </>
)

export { TriStateSwitchPage }
