import { Box, Button } from "@asd14/ui"
import { Example } from "@self/features/example/index.tsx"
import { ComponentTokens } from "@self/ui/component-tokens/index.tsx"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import { findCommentSummary } from "@self/utils/source.ts"
import type { FC } from "react"

import { META } from "./meta.ts"
import boxCss from "../../../../../src/ui/box/box.module.css?raw"
import boxSource from "../../../../../src/ui/box/box.tsx?raw"

const BOX_SUMMARY = findCommentSummary(boxSource, "Box")

const BoxPage: FC = () => (
  <>
    <PageHeader title={META.title}>
      <InlineCode text={BOX_SUMMARY} />
    </PageHeader>
    <ComponentTokens modules={[boxCss]} />
    <Example
      title="bar"
      description="The title row gets its own background."
      code={`
<Box
  title="Fill"
  toolbar={
    <Button variant="ghost" size="inline">
      Copy
    </Button>
  }>
  <div className="font-mono">const x = 1</div>
</Box>
<Box title="Fill, shadow" hasShadow={true}>
  <div className="font-mono">const x = 1</div>
</Box>
`}>
      <div className="grid grid-cols-2 gap-2">
        <Box
          title="Fill"
          toolbar={
            <Button variant="ghost" size="inline">
              Copy
            </Button>
          }>
          <div className="font-mono">const x = 1</div>
        </Box>
        <Box
          title="Fill, shadow"
          hasShadow={true}
          toolbar={
            <Button variant="ghost" size="inline">
              Copy
            </Button>
          }>
          <div className="font-mono">const x = 1</div>
        </Box>
      </div>
    </Example>
    <Example
      title="legend"
      description="The title sits in the top line, between brackets."
      code={`
<Box
  title="Border"
  titleVariant="legend"
  toolbar={
    <Button variant="ghost" size="inline">
      Copy
    </Button>
  }>
  <div className="font-mono">const x = 1</div>
</Box>
<Box title="No border, shadow" titleVariant="legend" hasBorder={false} hasShadow={true}>
  <div className="font-mono">const x = 1</div>
</Box>
`}>
      <div className="grid grid-cols-2 gap-2">
        <Box
          title="Border"
          titleVariant="legend"
          toolbar={
            <Button variant="ghost" size="inline">
              Copy
            </Button>
          }>
          <div className="font-mono">const x = 1</div>
        </Box>
        <Box
          title="Border, shadow"
          titleVariant="legend"
          hasShadow={true}
          toolbar={
            <Button variant="ghost" size="inline">
              Copy
            </Button>
          }>
          <div className="font-mono">const x = 1</div>
        </Box>
        <Box
          title="No border"
          titleVariant="legend"
          hasBorder={false}
          toolbar={
            <Button variant="ghost" size="inline">
              Copy
            </Button>
          }>
          <div className="font-mono">const x = 1</div>
        </Box>
        <Box
          title="No border, shadow"
          titleVariant="legend"
          hasBorder={false}
          hasShadow={true}
          toolbar={
            <Button variant="ghost" size="inline">
              Copy
            </Button>
          }>
          <div className="font-mono">const x = 1</div>
        </Box>
      </div>
    </Example>
    <Example
      title="legend-center"
      description="The title sits in the middle of the top line."
      code={`
<Box
  title="Border"
  titleVariant="legend-center"
  toolbar={
    <Button variant="ghost" size="inline">
      Copy
    </Button>
  }>
  <div className="font-mono">const x = 1</div>
</Box>
<Box title="No border, shadow" titleVariant="legend-center" hasBorder={false} hasShadow={true}>
  <div className="font-mono">const x = 1</div>
</Box>
`}>
      <div className="grid grid-cols-2 gap-2">
        <Box
          title="Border"
          titleVariant="legend-center"
          toolbar={
            <Button variant="ghost" size="inline">
              Copy
            </Button>
          }>
          <div className="font-mono">const x = 1</div>
        </Box>
        <Box
          title="Border, shadow"
          titleVariant="legend-center"
          hasShadow={true}
          toolbar={
            <Button variant="ghost" size="inline">
              Copy
            </Button>
          }>
          <div className="font-mono">const x = 1</div>
        </Box>
        <Box
          title="No border"
          titleVariant="legend-center"
          hasBorder={false}
          toolbar={
            <Button variant="ghost" size="inline">
              Copy
            </Button>
          }>
          <div className="font-mono">const x = 1</div>
        </Box>
        <Box
          title="No border, shadow"
          titleVariant="legend-center"
          hasBorder={false}
          hasShadow={true}
          toolbar={
            <Button variant="ghost" size="inline">
              Copy
            </Button>
          }>
          <div className="font-mono">const x = 1</div>
        </Box>
      </div>
    </Example>
    <Example
      title="legend-reverse"
      description="The title sits in the top line, in a block of the frame's color."
      code={`
<Box
  title="Border"
  titleVariant="legend-reverse"
  toolbar={
    <Button variant="ghost" size="inline">
      Copy
    </Button>
  }>
  <div className="font-mono">const x = 1</div>
</Box>
<Box title="No border, shadow" titleVariant="legend-reverse" hasBorder={false} hasShadow={true}>
  <div className="font-mono">const x = 1</div>
</Box>
`}>
      <div className="grid grid-cols-2 gap-2">
        <Box
          title="Border"
          titleVariant="legend-reverse"
          toolbar={
            <Button variant="ghost" size="inline">
              Copy
            </Button>
          }>
          <div className="font-mono">const x = 1</div>
        </Box>
        <Box
          title="Border, shadow"
          titleVariant="legend-reverse"
          hasShadow={true}
          toolbar={
            <Button variant="ghost" size="inline">
              Copy
            </Button>
          }>
          <div className="font-mono">const x = 1</div>
        </Box>
        <Box
          title="No border"
          titleVariant="legend-reverse"
          hasBorder={false}
          toolbar={
            <Button variant="ghost" size="inline">
              Copy
            </Button>
          }>
          <div className="font-mono">const x = 1</div>
        </Box>
        <Box
          title="No border, shadow"
          titleVariant="legend-reverse"
          hasBorder={false}
          hasShadow={true}
          toolbar={
            <Button variant="ghost" size="inline">
              Copy
            </Button>
          }>
          <div className="font-mono">const x = 1</div>
        </Box>
      </div>
    </Example>
    <Example
      title="tab"
      description="The title sits in a tab above the box."
      code={`
<Box
  title="Border"
  titleVariant="tab"
  toolbar={
    <Button variant="ghost" size="inline">
      Copy
    </Button>
  }>
  <div className="font-mono">const x = 1</div>
</Box>
<Box title="No border, shadow" titleVariant="tab" hasBorder={false} hasShadow={true}>
  <div className="font-mono">const x = 1</div>
</Box>
`}>
      <div className="grid grid-cols-2 gap-2">
        <Box
          title="Border"
          titleVariant="tab"
          toolbar={
            <Button variant="ghost" size="inline">
              Copy
            </Button>
          }>
          <div className="font-mono">const x = 1</div>
        </Box>
        <Box
          title="Border, shadow"
          titleVariant="tab"
          hasShadow={true}
          toolbar={
            <Button variant="ghost" size="inline">
              Copy
            </Button>
          }>
          <div className="font-mono">const x = 1</div>
        </Box>
        <Box
          title="No border"
          titleVariant="tab"
          hasBorder={false}
          toolbar={
            <Button variant="ghost" size="inline">
              Copy
            </Button>
          }>
          <div className="font-mono">const x = 1</div>
        </Box>
        <Box
          title="No border, shadow"
          titleVariant="tab"
          hasBorder={false}
          hasShadow={true}
          toolbar={
            <Button variant="ghost" size="inline">
              Copy
            </Button>
          }>
          <div className="font-mono">const x = 1</div>
        </Box>
      </div>
    </Example>
    <Example
      title="reverse"
      description="The title sits alone, with its text and background colors swapped."
      code={`
<Box
  title="Fill" titleVariant="reverse"
  toolbar={
    <Button variant="ghost" size="inline">
      Copy
    </Button>
  }>
  <div className="font-mono">const x = 1</div>
</Box>
<Box title="Fill, shadow" titleVariant="reverse" hasShadow={true}>
  <div className="font-mono">const x = 1</div>
</Box>
`}>
      <div className="grid grid-cols-2 gap-2">
        <Box
          title="Fill"
          titleVariant="reverse"
          toolbar={
            <Button variant="ghost" size="inline">
              Copy
            </Button>
          }>
          <div className="font-mono">const x = 1</div>
        </Box>
        <Box
          title="Fill, shadow"
          titleVariant="reverse"
          hasShadow={true}
          toolbar={
            <Button variant="ghost" size="inline">
              Copy
            </Button>
          }>
          <div className="font-mono">const x = 1</div>
        </Box>
      </div>
    </Example>
    <Example
      title="rule"
      description="A rule sits under the title row."
      code={`
<Box
  title="Fill" titleVariant="rule"
  toolbar={
    <Button variant="ghost" size="inline">
      Copy
    </Button>
  }>
  <div className="font-mono">const x = 1</div>
</Box>
<Box title="Fill, shadow" titleVariant="rule" hasShadow={true}>
  <div className="font-mono">const x = 1</div>
</Box>
`}>
      <div className="grid grid-cols-2 gap-2">
        <Box
          title="Fill"
          titleVariant="rule"
          toolbar={
            <Button variant="ghost" size="inline">
              Copy
            </Button>
          }>
          <div className="font-mono">const x = 1</div>
        </Box>
        <Box
          title="Fill, shadow"
          titleVariant="rule"
          hasShadow={true}
          toolbar={
            <Button variant="ghost" size="inline">
              Copy
            </Button>
          }>
          <div className="font-mono">const x = 1</div>
        </Box>
      </div>
    </Example>
    <Example
      title="footer"
      description="Each item sits in the bottom line, between ┤ and ├. Without a frame, the items sit in the last row."
      code={`
<Box
  title="Border"
  titleVariant="legend"
  footer={
    <>
      <a href="#reset">Reset</a>
      <a href="#register">Register</a>
    </>
  }>
  <div className="font-mono">const x = 1</div>
</Box>
`}>
      <div className="grid grid-cols-2 gap-2">
        <Box
          title="Border"
          titleVariant="legend"
          footer={
            <>
              <a href="#footer">Reset</a>
              <a href="#footer">Register</a>
            </>
          }>
          <div className="font-mono">const x = 1</div>
        </Box>
        <Box
          title="Border, tab"
          titleVariant="tab"
          hasShadow={true}
          footer={
            <>
              <a href="#footer">Reset</a>
              <a href="#footer">Register</a>
            </>
          }>
          <div className="font-mono">const x = 1</div>
        </Box>
        <Box
          title="No border"
          titleVariant="legend"
          hasBorder={false}
          footer={
            <>
              <a href="#footer">Reset</a>
              <a href="#footer">Register</a>
            </>
          }>
          <div className="font-mono">const x = 1</div>
        </Box>
        <Box
          title="Fill"
          footer={
            <>
              <a href="#footer">Reset</a>
              <a href="#footer">Register</a>
            </>
          }>
          <div className="font-mono">const x = 1</div>
        </Box>
      </div>
    </Example>
    <Example
      title="nested"
      description="A Box inside a framed Box draws no frame of its own, and shows by its fill."
      code={`
<Box title="Outer" titleVariant="legend">
  <Box title="Inner legend" titleVariant="legend">
    <div className="font-mono">const x = 1</div>
  </Box>
  <Box title="Inner bar">
    <div className="font-mono">const y = 2</div>
  </Box>
</Box>
`}>
      <Box title="Outer" titleVariant="legend">
        <div className="grid grid-cols-2 gap-2">
          <Box title="Inner legend" titleVariant="legend">
            <div className="font-mono">const x = 1</div>
          </Box>
          <Box title="Inner bar">
            <div className="font-mono">const y = 2</div>
          </Box>
        </div>
      </Box>
    </Example>
  </>
)

export { BoxPage }
