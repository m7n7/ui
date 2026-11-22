import { Button, Checkbox, GridBlock } from "@asd14/ui"
import { Example } from "@self/features/example/index.tsx"
import { ComponentTokens } from "@self/ui/component-tokens/index.tsx"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import { findCommentSummary } from "@self/utils/source.ts"
import type { FC } from "react"

import { META } from "./meta.ts"
import gridBlockCss from "../../../../../src/ui/grid-block/grid-block.module.css?raw"
import gridBlockSource from "../../../../../src/ui/grid-block/grid-block.tsx?raw"

const GRID_BLOCK_SUMMARY = findCommentSummary(gridBlockSource, "GridBlock")

const GridBlockPage: FC = () => (
  <>
    <PageHeader title={META.title}>
      <InlineCode text={GRID_BLOCK_SUMMARY} />
    </PageHeader>
    <ComponentTokens modules={[gridBlockCss]} />
    {/* The example draws its own GridBlock, with its own Grid, so this one starts off */}
    <Example
      title="With a title"
      description="`title` names the block in its title row. Check Grid to draw the cells over the text."
      code={`
<GridBlock title="Cells">
  <pre>One glyph per cell, one line per row.</pre>
</GridBlock>
`}>
      <GridBlock title="Cells">
        <pre>
          {[
            "One glyph per cell, one line per row.",
            "Check Grid to draw the cells over the text.",
          ].join("\n")}
        </pre>
      </GridBlock>
    </Example>
    <Example
      title="Grid on at first"
      description="`defaultShowGrid` checks Grid at first, so each control shows its rows."
      defaultShowGrid={true}
      code={`
<GridBlock defaultShowGrid={true}>
  <Button>Save</Button>
  <Checkbox defaultIsChecked={true}>Remember</Checkbox>
</GridBlock>
`}>
      {/* `items-start` lines up the tops, so each height shows its rows */}
      <div className="flex items-start gap-2">
        <Button>Save</Button>
        <Button variant="outline" size="sm">
          Discard
        </Button>
        <Checkbox defaultIsChecked={true}>Remember</Checkbox>
      </div>
    </Example>
  </>
)

export { GridBlockPage }
