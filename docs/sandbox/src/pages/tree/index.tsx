import { Tree } from "@asd14/ui"
import { Example } from "@self/features/example/index.tsx"
import { ComponentTokens } from "@self/ui/component-tokens/index.tsx"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import { findCommentSummary } from "@self/utils/source.ts"
import type { FC } from "react"

import { META } from "./meta.ts"
import treeCss from "../../../../../src/ui/tree/tree.module.css?raw"
import treeSource from "../../../../../src/ui/tree/tree.tsx?raw"

const TREE_SUMMARY = findCommentSummary(treeSource, "Tree")

const TreePage: FC = () => (
  <>
    <PageHeader title={META.title}>
      <InlineCode text={TREE_SUMMARY} />
    </PageHeader>
    <ComponentTokens modules={[treeCss]} />
    <Example
      title="Classes"
      description="`├─ ` and `└─ ` sit before each child, and `│  ` per level above it."
      code={`
<Tree
  items={[
    {
      label: "Thing",
      children: [
        {
          label: "Agent",
          children: [{ label: "Person" }, { label: "Organization" }],
        },
        { label: "Place", children: [{ label: "City" }] },
        { label: "Event" },
      ],
    },
  ]}
/>
`}>
      <Tree
        items={[
          {
            label: "Thing",
            children: [
              {
                label: "Agent",
                children: [
                  { label: "Person" },
                  {
                    label: "Organization",
                    children: [{ label: "Company" }, { label: "University" }],
                  },
                ],
              },
              { label: "Place", children: [{ label: "City" }] },
              { label: "Event" },
            ],
          },
        ]}
      />
    </Example>
    <Example
      title="Files"
      description="Two top items, and labels that are not plain text."
      code={`
<Tree
  items={[
    {
      label: <b>src/</b>,
      children: [{ label: "index.ts" }],
    },
    { label: "package.json" },
  ]}
/>
`}>
      <Tree
        items={[
          {
            label: <b>src/</b>,
            children: [
              {
                label: <b>ui/</b>,
                children: [{ label: "tree.tsx" }, { label: "tree.module.css" }],
              },
              { label: "index.ts" },
            ],
          },
          { label: "package.json" },
        ]}
      />
    </Example>
  </>
)

export { TreePage }
