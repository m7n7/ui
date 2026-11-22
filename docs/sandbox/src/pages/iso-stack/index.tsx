import { ComponentTokens } from "@self/ui/component-tokens/index.tsx"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import { findCommentSummary } from "@self/utils/source.ts"
import type { FC } from "react"

import { OntologiesExample } from "./examples/ontologies/index.tsx"
import { SideBySideExample } from "./examples/side-by-side/index.tsx"
import { META } from "./meta.ts"
import isoStackCss from "../../../../../src/ui/iso-stack/iso-stack.module.css?raw"
import isoStackSource from "../../../../../src/ui/iso-stack/iso-stack.tsx?raw"

const ISO_STACK_SUMMARY = findCommentSummary(isoStackSource, "IsoStack")

const IsoStackPage: FC = () => (
  <>
    <PageHeader title={META.title}>
      <InlineCode text={ISO_STACK_SUMMARY} />
    </PageHeader>
    <ComponentTokens modules={[isoStackCss]} />
    <OntologiesExample />
    <SideBySideExample />
  </>
)

export { IsoStackPage }
