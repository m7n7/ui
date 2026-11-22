import { Label, Textarea } from "@asd14/ui"
import { Example } from "@self/features/example/index.tsx"
import { ComponentTokens } from "@self/ui/component-tokens/index.tsx"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import { findCommentSummary } from "@self/utils/source.ts"
import type { FC } from "react"

import { META } from "./meta.ts"
import textareaCss from "../../../../../src/ui/textarea/textarea.module.css?raw"
import textareaSource from "../../../../../src/ui/textarea/textarea.tsx?raw"

const TEXTAREA_SUMMARY = findCommentSummary(textareaSource, "Textarea")

const TextareaPage: FC = () => (
  <>
    <PageHeader title={META.title}>
      <InlineCode text={TEXTAREA_SUMMARY} />
    </PageHeader>
    <ComponentTokens modules={[textareaCss]} />
    <Example
      title="Rows"
      description="`rows` sets the lines, and the box is one row taller."
      code={`
<Label htmlFor="title">One row</Label>
<Textarea id="title" rows={1} placeholder="A label" />

<Label htmlFor="summary">Three rows</Label>
<Textarea id="summary" rows={3} />

<Label htmlFor="root">Disabled</Label>
<Textarea id="root" rows={2} disabled={true} />
`}>
      <div className="grid gap-1 max-width-sm">
        <div>
          <Label htmlFor="textarea-rows-one">One row</Label>
          <Textarea id="textarea-rows-one" rows={1} placeholder="A label" />
        </div>
        <div>
          <Label htmlFor="textarea-rows-three">Three rows</Label>
          <Textarea
            id="textarea-rows-three"
            rows={3}
            defaultValue={[
              "A person, alive or dead,",
              "real or imagined,",
              "with a name.",
            ].join("\n")}
          />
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
    </Example>
    <Example
      title="Plain textarea"
      description="The plain elements take the look of `Label` and `Textarea` from the global styles."
      code={`
<label>
  Comment
  <textarea rows={3} placeholder="What the class contains" />
</label>
`}>
      <div className="max-width-sm">
        <label>
          Comment
          <textarea rows={3} placeholder="What the class contains" />
        </label>
      </div>
    </Example>
  </>
)

export { TextareaPage }
