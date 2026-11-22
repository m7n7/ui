import { Checkbox } from "@asd14/ui"
import { Example } from "@self/features/example/index.tsx"
import { ComponentTokens } from "@self/ui/component-tokens/index.tsx"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import { findCommentSummary } from "@self/utils/source.ts"
import { useState } from "react"
import type { FC } from "react"

import { META } from "./meta.ts"
import checkboxCss from "../../../../../src/ui/checkbox/checkbox.module.css?raw"
import checkboxSource from "../../../../../src/ui/checkbox/checkbox.tsx?raw"

const CHECKBOX_SUMMARY = findCommentSummary(checkboxSource, "Checkbox")

const ControlledCheckbox: FC = () => {
  const [isGridShown, setIsGridShown] = useState(false)

  return (
    <div className="flex flex-col items-start gap-1 font-mono">
      <Checkbox isChecked={isGridShown} onChange={setIsGridShown}>
        Grid
      </Checkbox>
      <span>{isGridShown ? "The grid is on" : "The grid is off"}</span>
    </div>
  )
}

const CheckboxPage: FC = () => (
  <>
    <PageHeader title={META.title}>
      <InlineCode text={CHECKBOX_SUMMARY} />
    </PageHeader>
    <ComponentTokens modules={[checkboxCss]} />
    <Example
      title="States"
      description="Checked, the mark shows `[■]`."
      code={`
<Checkbox>Unchecked</Checkbox>
<Checkbox defaultIsChecked={true}>Checked</Checkbox>
<Checkbox disabled={true}>Disabled</Checkbox>
`}>
      <div className="flex flex-col items-start gap-1">
        <Checkbox>Unchecked</Checkbox>
        <Checkbox defaultIsChecked={true}>Checked</Checkbox>
        <Checkbox disabled={true}>Disabled</Checkbox>
        <Checkbox defaultIsChecked={true} disabled={true}>
          Disabled and checked
        </Checkbox>
      </div>
    </Example>
    <Example
      title="Controlled"
      description="Pass `isChecked` with `onChange`, and the text below follows the box."
      code={`
const [isGridShown, setIsGridShown] = useState(false)

<Checkbox isChecked={isGridShown} onChange={setIsGridShown}>
  Grid
</Checkbox>
`}>
      <ControlledCheckbox />
    </Example>
  </>
)

export { CheckboxPage }
