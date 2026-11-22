import { Button, Callout, GearIcon, TriStateSwitch } from "@asd14/ui"
import { icons } from "@asd14/ui/icons"
import { Example } from "@self/features/example/index.tsx"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import { useState } from "react"
import type { FC } from "react"
import { META } from "./meta.ts"

// `items-start` lines up the tops, so each height shows its rows
const Sizes: FC = () => {
  const [size, setSize] = useState<"sm" | "md" | "lg">("md")

  return (
    <div className="flex flex-wrap items-start gap-2">
      <Button size="sm">Small</Button>
      <Button>Default</Button>
      <Button size="lg">Large</Button>
      <Button size="icon" aria-label="Settings">
        <GearIcon />
      </Button>
      <TriStateSwitch
        label="Text size"
        options={[
          { value: "sm", label: "Small", icon: "S" },
          { value: "md", label: "Medium", icon: "M" },
          { value: "lg", label: "Large", icon: "L" },
        ]}
        value={size}
        onChange={setSize}
      />
    </div>
  )
}

const GridPage: FC = () => (
  <>
    <PageHeader title={META.title}>
      <InlineCode text="The kit sits on a grid of cells. One cell is one glyph of the text font at 13.333px: `--asd14-unit-column` is 8px wide, and `--asd14-unit-row` is 16px high. Every space and size is a whole number of cells, eg. `calc(2 * var(--asd14-unit-row))`." />
    </PageHeader>
    <Example
      title="Cells"
      description="A cell is 8px wide and 16px high."
      defaultShowGrid={true}
      code={`
<pre>
  {"One glyph per cell, one line per row.\\n┌──────┐\\n│ cell │\\n└──────┘"}
</pre>
`}>
      <pre>
        {[
          "One glyph per cell, one line per row.",
          "A cell is 8px wide and 16px high.",
          "",
          icons.lines.cornerTopLeft +
            icons.lines.horizontal.repeat(6) +
            icons.lines.cornerTopRight,
          `${icons.lines.vertical} cell ${icons.lines.vertical}`,
          icons.lines.cornerBottomLeft +
            icons.lines.horizontal.repeat(6) +
            icons.lines.cornerBottomRight,
        ].join("\n")}
      </pre>
    </Example>
    <Example
      title="Spacing"
      description="`p-N` pads by N cells, and `gap-N` sets N rows between rows and N columns between columns."
      defaultShowGrid={true}
      code={`
<div className="p-1 bg-primary">p-1</div>
<div className="py-1 px-2 bg-primary">py-1 px-2</div>

<div className="flex gap-1">
  <div className="bg-primary">one</div>
  <div className="bg-primary">two</div>
</div>
`}>
      <div className="grid gap-2 font-mono">
        <div className="flex items-start gap-2">
          <div className="p-1 bg-primary">p-1</div>
          <div className="p-2 bg-primary">p-2</div>
          <div className="py-1 px-2 bg-primary">py-1 px-2</div>
        </div>
        <div className="flex items-start gap-1">
          <div className="bg-primary">one</div>
          <div className="bg-primary">two</div>
          <div className="bg-primary">three</div>
        </div>
        <div className="flex flex-col items-start gap-1">
          <div className="bg-primary">one</div>
          <div className="bg-primary">two</div>
          <div className="bg-primary">three</div>
        </div>
      </div>
    </Example>
    <Example
      title="Sizes"
      description="`items-start` lines up the tops, so each height shows its rows."
      defaultShowGrid={true}
      code={`
<div className="flex items-start gap-2">
  <Button size="sm">Small</Button>
  <Button>Default</Button>
  <Button size="lg">Large</Button>
</div>
`}>
      <Sizes />
    </Example>
    <Example
      title="Shadow"
      description="The shadow sits 1 column right and half a row down."
      defaultShowGrid={true}
      code={`
<Button>Save</Button>
<Callout>The shadow sits 1 column right and half a row down.</Callout>
`}>
      {/* The Callout brings its own margin of 2 rows above and below. The
          `flex` wrapper lays the Button out as a flex item: as inline
          content, it would sit on the baseline of the prose font */}
      <div className="grid">
        <div className="flex">
          <Button>Save</Button>
        </div>
        <Callout className="max-width-lg">
          The shadow sits 1 column right and half a row down.
        </Callout>
      </div>
    </Example>
  </>
)

export { GridPage }
