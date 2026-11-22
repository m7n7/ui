import { Tag } from "@asd14/ui"
import { Example } from "@self/features/example/index.tsx"
import { ComponentTokens } from "@self/ui/component-tokens/index.tsx"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import { findCommentSummary } from "@self/utils/source.ts"
import type { FC } from "react"

import { META } from "./meta.ts"
import tagCss from "../../../../../src/ui/tag/tag.module.css?raw"
import tagSource from "../../../../../src/ui/tag/tag.tsx?raw"

const TAG_SUMMARY = findCommentSummary(tagSource, "Tag")

const TagPage: FC = () => (
  <>
    <PageHeader title={META.title}>
      <InlineCode text={TAG_SUMMARY} />
    </PageHeader>
    <ComponentTokens modules={[tagCss]} />
    <Example
      title="Labels"
      description="Reverse video: the text takes the page's color, and the background the text's."
      code={`
<Tag>tsx</Tag> save.tsx
<Tag>beta</Tag>
<Tag>v4.0.0</Tag>
`}>
      <div className="flex items-center gap-1 font-mono">
        <Tag>tsx</Tag>
        <span>save.tsx</span>
        <Tag>beta</Tag>
        <Tag>v4.0.0</Tag>
      </div>
    </Example>
    <Example
      title="Shapes"
      description="Each end draws its shape inside the column of padding, so the size stays whole cells."
      code={`
<Tag shape="square">square</Tag>
<Tag shape="round">round</Tag>
<Tag shape="triangle">triangle</Tag>
<Tag shape="ribbon">ribbon</Tag>
<Tag shape="slant-top">slant-top</Tag>
<Tag shape="slant-bottom">slant-bottom</Tag>
`}>
      <div className="flex flex-wrap items-center gap-2 font-mono">
        <Tag shape="square">square</Tag>
        <Tag shape="round">round</Tag>
        <Tag shape="triangle">triangle</Tag>
        <Tag shape="ribbon">ribbon</Tag>
        <Tag shape="slant-top">slant-top</Tag>
        <Tag shape="slant-bottom">slant-bottom</Tag>
      </div>
    </Example>
    <Example
      title="Tones"
      description="The fill is the role color, the text its on-color."
      code={`
<Tag tone="accent">accent</Tag>
<Tag tone="success">success</Tag>
<Tag tone="warning">warning</Tag>
<Tag tone="error">error</Tag>
<Tag tone="info">info</Tag>
<Tag tone="important">important</Tag>
`}>
      <div className="flex flex-wrap items-center gap-2 font-mono">
        <Tag tone="accent">accent</Tag>
        <Tag tone="success">success</Tag>
        <Tag tone="warning">warning</Tag>
        <Tag tone="error">error</Tag>
        <Tag tone="info">info</Tag>
        <Tag tone="important">important</Tag>
      </div>
    </Example>
  </>
)

export { TagPage }
