import { Radio, RadioGroup } from "@asd14/ui"
import { Example } from "@self/features/example/index.tsx"
import { ComponentTokens } from "@self/ui/component-tokens/index.tsx"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import { findCommentSummary } from "@self/utils/source.ts"
import { useState } from "react"
import type { FC } from "react"

import { META } from "./meta.ts"
import radioCss from "../../../../../src/ui/radio/radio.module.css?raw"
import radioSource from "../../../../../src/ui/radio/radio.tsx?raw"

const RADIO_SUMMARY = findCommentSummary(radioSource, "Radio")

const Group: FC = () => {
  const [cardinality, setCardinality] = useState<string | undefined>("one")

  return (
    <div className="grid gap-1 font-mono">
      <RadioGroup
        label="Cardinality"
        value={cardinality}
        onChange={setCardinality}>
        <Radio value="one">One</Radio>
        <Radio value="many">Many</Radio>
        <Radio value="none" disabled={true}>
          None
        </Radio>
      </RadioGroup>
      <span>{`Picked ${cardinality ?? "none"}`}</span>
    </div>
  )
}

const RadioPage: FC = () => (
  <>
    <PageHeader title={META.title}>
      <InlineCode text={RADIO_SUMMARY} />
    </PageHeader>
    <ComponentTokens modules={[radioCss]} />
    <Example
      title="Group"
      description="The user picks one option, and the arrow keys move between them."
      code={`
const [cardinality, setCardinality] = useState<string | undefined>("one")

<RadioGroup label="Cardinality" value={cardinality} onChange={setCardinality}>
  <Radio value="one">One</Radio>
  <Radio value="many">Many</Radio>
  <Radio value="none" disabled={true}>
    None
  </Radio>
</RadioGroup>
`}>
      <Group />
    </Example>
    <Example
      title="Disabled group"
      description="`disabled` on the group dims every option."
      code={`
<RadioGroup
  label="Range"
  value="text"
  onChange={() => undefined}
  disabled={true}>
  <Radio value="text">Text</Radio>
  <Radio value="number">Number</Radio>
</RadioGroup>
`}>
      <RadioGroup
        label="Range"
        value="text"
        onChange={() => undefined}
        disabled={true}>
        <Radio value="text">Text</Radio>
        <Radio value="number">Number</Radio>
      </RadioGroup>
    </Example>
    {/* Radios with one `name` form a group */}
    <Example
      title="Plain radio"
      description="The plain elements take the look of `Radio` and `Checkbox` from the global styles."
      code={`
<label>
  <input type="radio" name="cardinality" defaultChecked={true} />
  One
</label>
<label>
  <input type="radio" name="cardinality" />
  Many
</label>
<label>
  <input type="checkbox" />
  Abstract
</label>
`}>
      <div className="grid gap-1">
        <div>
          <label>
            <input
              type="radio"
              name="plain-cardinality"
              defaultChecked={true}
            />
            One
          </label>
          <label>
            <input type="radio" name="plain-cardinality" />
            Many
          </label>
          <label>
            <input type="radio" name="plain-cardinality" disabled={true} />
            None
          </label>
        </div>
        <label>
          <input type="checkbox" />
          Abstract
        </label>
      </div>
    </Example>
  </>
)

export { RadioPage }
