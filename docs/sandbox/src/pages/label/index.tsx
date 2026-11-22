import { Input, Label, Textarea } from "@asd14/ui"
import { Example } from "@self/features/example/index.tsx"
import { ComponentTokens } from "@self/ui/component-tokens/index.tsx"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import { findCommentSummary } from "@self/utils/source.ts"
import type { FC } from "react"

import { META } from "./meta.ts"
import labelCss from "../../../../../src/ui/label/label.module.css?raw"
import labelSource from "../../../../../src/ui/label/label.tsx?raw"

const LABEL_SUMMARY = findCommentSummary(labelSource, "Label")

const LabelPage: FC = () => (
  <>
    <PageHeader title={META.title}>
      <InlineCode text={LABEL_SUMMARY} />
    </PageHeader>
    <ComponentTokens modules={[labelCss]} />
    <Example
      title="Names a control"
      description="A click on a name focuses its control."
      code={`
<Label htmlFor="name">Name</Label>
<Input id="name" placeholder="Person" />

<Label htmlFor="comment">Comment</Label>
<Textarea id="comment" rows={2} />
`}>
      <div className="grid gap-1 max-width-sm">
        <div>
          <Label htmlFor="label-names-name">Name</Label>
          <Input id="label-names-name" placeholder="Person" />
        </div>
        <div>
          <Label htmlFor="label-names-comment">Comment</Label>
          <Textarea id="label-names-comment" rows={2} />
        </div>
      </div>
    </Example>
    {/* Around a checkbox or a radio, a plain label names an option, in the
        regular weight */}
    <Example
      title="Plain label"
      description="A plain label is bold, one row above its control."
      code={`
<label>
  Name
  <input placeholder="Person" />
</label>
<label>
  <input type="checkbox" defaultChecked={true} />
  Abstract
</label>
`}>
      <div className="grid gap-1 max-width-sm">
        <label>
          Name
          <input placeholder="Person" />
        </label>
        <label>
          <input type="checkbox" defaultChecked={true} />
          Abstract
        </label>
      </div>
    </Example>
  </>
)

export { LabelPage }
