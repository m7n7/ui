import { ColorSchemeSwitch } from "@asd14/ui"
import { Example } from "@self/features/example/index.tsx"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import { findCommentSummary } from "@self/utils/source.ts"
import type { FC } from "react"

import { META } from "./meta.ts"
import switchSource from "../../../../../src/features/theme/ui/color-scheme-switch.tsx?raw"

const COLOR_SCHEME_SWITCH_SUMMARY = findCommentSummary(
  switchSource,
  "ColorSchemeSwitch"
)

const ColorSchemeSwitchPage: FC = () => (
  <>
    <PageHeader title={META.title}>
      <InlineCode text={COLOR_SCHEME_SWITCH_SUMMARY} />
    </PageHeader>
    <Example
      title="Switch"
      description="It switches the scheme of the whole page, as the one in the Settings dialog does."
      code={`
<ThemeProvider>
  <ColorSchemeSwitch />
</ThemeProvider>
`}>
      <ColorSchemeSwitch />
    </Example>
  </>
)

export { ColorSchemeSwitchPage }
