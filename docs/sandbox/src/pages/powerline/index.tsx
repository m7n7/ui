import {
  CodeBlock,
  FileDirectoryIcon,
  Heading,
  Powerline,
  PowerlineSegment,
} from "@asd14/ui"
import { Example } from "@self/features/example/index.tsx"
import { ComponentHeader } from "@self/ui/component-header/index.tsx"
import { ComponentTokens } from "@self/ui/component-tokens/index.tsx"
import type { FC } from "react"

import { META } from "./meta.ts"
import powerlineCss from "../../../../../src/components/powerline/powerline.module.css?raw"
import powerlineSource from "../../../../../src/components/powerline/powerline.tsx?raw"

const PowerlinePage: FC = () => (
  <>
    <ComponentHeader title={META.title} source={powerlineSource} />

    <Heading level={2}>Tones</Heading>
    <p>
      Without a <code>tone</code>, a segment is in reverse video, as a Tag. A
      tone fills it with a role color of the theme.
    </p>
    <Example
      aria-label="Tones"
      code={`
<Powerline>
  <PowerlineSegment>~/app</PowerlineSegment>
  <PowerlineSegment tone="success">main</PowerlineSegment>
  <PowerlineSegment tone="info">v24.11.0</PowerlineSegment>
</Powerline>
`}>
      <Powerline>
        <PowerlineSegment>~/app</PowerlineSegment>
        <PowerlineSegment tone="success">main</PowerlineSegment>
        <PowerlineSegment tone="info">v24.11.0</PowerlineSegment>
      </Powerline>
    </Example>

    <Heading level={2}>Trail</Heading>
    <p>
      <code>hasTrail</code> fades the row in with <code>░▒▓</code>, in the fill
      of the first segment.
    </p>
    <Example
      aria-label="Trail"
      code={`
<Powerline hasTrail={true}>
  <PowerlineSegment tone="warning">~/app</PowerlineSegment>
  <PowerlineSegment tone="success">main</PowerlineSegment>
</Powerline>
`}>
      <Powerline hasTrail={true}>
        <PowerlineSegment tone="warning">~/app</PowerlineSegment>
        <PowerlineSegment tone="success">main</PowerlineSegment>
      </Powerline>
    </Example>

    <Heading level={2}>Direction</Heading>
    <p>
      <code>direction=&quot;left&quot;</code> turns the triangles to the left,
      as a terminal&apos;s right prompt draws them. The trail moves to the right
      end.
    </p>
    <Example
      aria-label="Direction"
      code={`
<Powerline direction="left" hasTrail={true}>
  <PowerlineSegment tone="info">12:04</PowerlineSegment>
  <PowerlineSegment tone="error">exit 1</PowerlineSegment>
</Powerline>
`}>
      <Powerline direction="left" hasTrail={true}>
        <PowerlineSegment tone="info">12:04</PowerlineSegment>
        <PowerlineSegment tone="error">exit 1</PowerlineSegment>
      </Powerline>
    </Example>

    <Heading level={2}>With an icon</Heading>
    <p>A segment may start with an icon, one column before its text.</p>
    <Example
      aria-label="With an icon"
      code={`
<Powerline>
  <PowerlineSegment tone="warning">
    <FileDirectoryIcon />
    gruvbox-react
  </PowerlineSegment>
</Powerline>
`}>
      <Powerline>
        <PowerlineSegment tone="warning">
          <FileDirectoryIcon />
          gruvbox-react
        </PowerlineSegment>
      </Powerline>
    </Example>

    <Heading level={2}>In a CodeBlock</Heading>
    <p>
      The title row of a CodeBlock is a Powerline: the language, then the{" "}
      <code>title</code> in the accent color.
    </p>
    <Example
      aria-label="In a CodeBlock"
      code={`
<CodeBlock language="css" title="index.css">
  {"body { margin: 0 }"}
</CodeBlock>
`}>
      <CodeBlock language="css" title="index.css">
        {"body { margin: 0 }"}
      </CodeBlock>
    </Example>

    <ComponentTokens modules={[powerlineCss]} />
  </>
)

export { PowerlinePage }
