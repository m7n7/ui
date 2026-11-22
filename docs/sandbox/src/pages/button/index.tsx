import { Button, GearIcon } from "@asd14/ui"
import { Example } from "@self/features/example/index.tsx"
import { ComponentTokens } from "@self/ui/component-tokens/index.tsx"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import { findCommentSummary } from "@self/utils/source.ts"
import type { FC } from "react"

import { META } from "./meta.ts"
import buttonCss from "../../../../../src/ui/button/button.module.css?raw"
import buttonSource from "../../../../../src/ui/button/button.tsx?raw"

const BUTTON_SUMMARY = findCommentSummary(buttonSource, "Button")

const ButtonPage: FC = () => (
  <>
    <PageHeader title={META.title}>
      <InlineCode text={BUTTON_SUMMARY} />
    </PageHeader>
    <ComponentTokens modules={[buttonCss]} />
    <Example
      title="Variants"
      description="A raised button casts the shadow. It moves halfway onto it on hover, and fully while the user presses it."
      code={`
<Button>Save</Button>
<Button variant="secondary">Cancel</Button>
<Button variant="outline">Preview</Button>
<Button variant="destructive">Delete</Button>
<Button variant="ghost">Skip</Button>
<Button variant="link">Read more</Button>
`}>
      <div className="flex flex-wrap gap-2">
        <Button>Save</Button>
        <Button variant="secondary">Cancel</Button>
        <Button variant="outline">Preview</Button>
        <Button variant="destructive">Delete</Button>
        <Button variant="ghost">Skip</Button>
        <Button variant="link">Read more</Button>
      </div>
    </Example>
    <Example
      title="Sizes"
      description="The height sets the rows, and the label centers in them. `inline` takes the cells of its label."
      code={`
<Button size="sm">Small</Button>
<Button>Default</Button>
<Button size="lg">Large</Button>
<Button size="icon" aria-label="Settings">
  <GearIcon />
</Button>
<Button size="inline" variant="ghost">
  Inline
</Button>
<Button disabled={true}>Disabled</Button>
`}>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm">Small</Button>
        <Button>Default</Button>
        <Button size="lg">Large</Button>
        <Button size="icon" aria-label="Settings">
          <GearIcon />
        </Button>
        <Button size="inline" variant="ghost">
          Inline
        </Button>
        <Button disabled={true}>Disabled</Button>
      </div>
    </Example>
    <Example
      title="As a link"
      description="Pass `render` to draw another element, eg. a link, in the look of a button."
      code={`
<Button variant="outline" render={<a href="/box" />}>
  Go to Box
</Button>
`}>
      {/* eslint-disable-next-line jsx-a11y/anchor-has-content -- Base UI fills the anchor with the children */}
      <Button variant="outline" render={<a href="/box" />}>
        Go to Box
      </Button>
    </Example>
  </>
)

export { ButtonPage }
