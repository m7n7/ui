import { Disclosure } from "@asd14/ui"
import { Example } from "@self/features/example/index.tsx"
import { ComponentTokens } from "@self/ui/component-tokens/index.tsx"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import { findCommentSummary } from "@self/utils/source.ts"
import { useState } from "react"
import type { FC } from "react"

import { META } from "./meta.ts"
import disclosureCss from "../../../../../src/ui/disclosure/disclosure.module.css?raw"
import disclosureSource from "../../../../../src/ui/disclosure/disclosure.tsx?raw"

const DISCLOSURE_SUMMARY = findCommentSummary(disclosureSource, "Disclosure")

const ControlledDisclosure: FC = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="grid gap-1 font-mono">
      <Disclosure title="Instances" isOpen={isOpen} onChange={setIsOpen}>
        Ada Lovelace
      </Disclosure>
      <span>{isOpen ? "The body shows" : "The body hides"}</span>
    </div>
  )
}

const DisclosurePage: FC = () => (
  <>
    <PageHeader title={META.title}>
      <InlineCode text={DISCLOSURE_SUMMARY} />
    </PageHeader>
    <ComponentTokens modules={[disclosureCss]} />
    <Example
      title="Closed and open"
      description="The summary starts with `▶` while closed and `▼` while open."
      code={`
<Disclosure title="Properties">
  <p>name, comment, subClassOf</p>
</Disclosure>
<Disclosure title="Superclasses" defaultIsOpen={true}>
  <p>Agent, then Thing.</p>
</Disclosure>
`}>
      <div className="grid gap-1">
        <Disclosure title="Properties">
          <p>name, comment, subClassOf</p>
        </Disclosure>
        <Disclosure title="Superclasses" defaultIsOpen={true}>
          <p>Agent, then Thing.</p>
        </Disclosure>
      </div>
    </Example>
    <Example
      title="Controlled"
      description="Pass `isOpen` with `onChange`, and the text below follows the body."
      code={`
const [isOpen, setIsOpen] = useState(false)

<Disclosure title="Instances" isOpen={isOpen} onChange={setIsOpen}>
  Ada Lovelace
</Disclosure>
`}>
      <ControlledDisclosure />
    </Example>
    <Example
      title="Plain details"
      description="The plain elements take the look of `Disclosure` from the global styles."
      code={`
<details>
  <summary>Properties</summary>
  <p>name, comment, subClassOf</p>
</details>
<details open={true}>
  <summary>Superclasses</summary>
  <p>Agent, then Thing.</p>
</details>
`}>
      <div className="grid gap-1">
        <details>
          <summary>Properties</summary>
          <p>name, comment, subClassOf</p>
        </details>
        <details open={true}>
          <summary>Superclasses</summary>
          <p>Agent, then Thing.</p>
        </details>
      </div>
    </Example>
  </>
)

export { DisclosurePage }
