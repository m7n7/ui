import { Callout } from "@asd14/ui"
import { Example } from "@self/features/example/index.tsx"
import { ComponentTokens } from "@self/ui/component-tokens/index.tsx"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import { findCommentSummary } from "@self/utils/source.ts"
import type { FC } from "react"

import { META } from "./meta.ts"
import calloutCss from "../../../../../src/ui/callout/callout.module.css?raw"
import calloutSource from "../../../../../src/ui/callout/callout.tsx?raw"

const CALLOUT_SUMMARY = findCommentSummary(calloutSource, "Callout")

const CalloutPage: FC = () => (
  <>
    <PageHeader title={META.title}>
      <InlineCode text={CALLOUT_SUMMARY} />
    </PageHeader>
    <ComponentTokens modules={[calloutCss]} />
    <Example
      title="Variants"
      description="Each variant sets one accent color, for the badge. The fill marks the box."
      code={`
<Callout variant="note">Read the summary before the details.</Callout>
<Callout variant="tip">Press Tab to move to the next field.</Callout>
<Callout variant="important">Save before you close the window.</Callout>
<Callout variant="warning">The import replaces every row.</Callout>
<Callout variant="caution">You cannot undo a deleted project.</Callout>
`}>
      <Callout variant="note">Read the summary before the details.</Callout>
      <Callout variant="tip">Press Tab to move to the next field.</Callout>
      <Callout variant="important">Save before you close the window.</Callout>
      <Callout variant="warning">The import replaces every row.</Callout>
      <Callout variant="caution">You cannot undo a deleted project.</Callout>
    </Example>
    <Example
      title="Custom title"
      description="`title` replaces the default title of the variant."
      code={`
<Callout variant="tip" title="Shortcut">
  Press / to search.
</Callout>
`}>
      <Callout variant="tip" title="Shortcut">
        Press / to search.
      </Callout>
    </Example>
  </>
)

export { CalloutPage }
