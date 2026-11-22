import { Field, PasswordInput } from "@asd14/ui"
import { Example } from "@self/features/example/index.tsx"
import { ComponentTokens } from "@self/ui/component-tokens/index.tsx"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import { findCommentSummary } from "@self/utils/source.ts"
import type { FC } from "react"

import { META } from "./meta.ts"
import passwordInputCss from "../../../../../src/ui/password-input/password-input.module.css?raw"
import passwordInputSource from "../../../../../src/ui/password-input/password-input.tsx?raw"

const PASSWORD_INPUT_SUMMARY = findCommentSummary(
  passwordInputSource,
  "PasswordInput"
)

const PasswordInputPage: FC = () => (
  <>
    <PageHeader title={META.title}>
      <InlineCode text={PASSWORD_INPUT_SUMMARY} />
    </PageHeader>
    <ComponentTokens modules={[passwordInputCss]} />
    <Example
      title="States"
      description="A click on the eye shows the password, a second click hides it."
      code={`
<Field label="Password">
  <PasswordInput autoComplete="new-password" placeholder="secret" />
</Field>
<Field label="Invalid" error="Type at least 6 characters">
  <PasswordInput autoComplete="off" defaultValue="grv" />
</Field>
<Field label="Disabled">
  <PasswordInput autoComplete="off" defaultValue="gruvbox" disabled={true} />
</Field>
`}>
      <div className="grid gap-2 max-width-sm">
        <Field label="Password">
          <PasswordInput autoComplete="new-password" placeholder="secret" />
        </Field>
        <Field label="Filled" description="At least 6 characters">
          <PasswordInput autoComplete="off" defaultValue="gruvbox" />
        </Field>
        <Field label="Invalid" error="Type at least 6 characters">
          <PasswordInput autoComplete="off" defaultValue="grv" />
        </Field>
        <Field label="Disabled">
          <PasswordInput
            autoComplete="off"
            defaultValue="gruvbox"
            disabled={true}
          />
        </Field>
      </div>
    </Example>
    <Example
      title="Another language"
      description="`toggleLabel` names the eye for screen readers, eg. in the language of the page."
      code={`
<PasswordInput aria-label="Wachtwoord" toggleLabel="Toon wachtwoord" />
`}>
      <div className="max-width-sm">
        <PasswordInput aria-label="Wachtwoord" toggleLabel="Toon wachtwoord" />
      </div>
    </Example>
  </>
)

export { PasswordInputPage }
