import { Heading } from "@asd14/ui"
import { Example } from "@self/features/example/index.tsx"
import { ComponentTokens } from "@self/ui/component-tokens/index.tsx"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import { findCommentSummary } from "@self/utils/source.ts"
import type { FC } from "react"

import { META } from "./meta.ts"
import headingCss from "../../../../../src/ui/heading/heading.module.css?raw"
import headingSource from "../../../../../src/ui/heading/heading.tsx?raw"

const HEADING_SUMMARY = findCommentSummary(headingSource, "Heading")

const HeadingPage: FC = () => (
  <>
    <PageHeader title={META.title}>
      <InlineCode text={HEADING_SUMMARY} />
    </PageHeader>
    <ComponentTokens modules={[headingCss]} />
    <Example
      title="Levels"
      description="`h1` doubles the size, `h2` is uppercase, and `h3` is the base."
      code={`
<Heading level={1}>Project settings</Heading>
<Heading level={2}>Members</Heading>
<Heading level={3}>Invitations</Heading>
`}>
      <div className="grid gap-1">
        <Heading level={1}>Project settings</Heading>
        <Heading level={2}>Members</Heading>
        <Heading level={3}>Invitations</Heading>
      </div>
    </Example>
  </>
)

export { HeadingPage }
