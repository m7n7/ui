import { Button, Dialog } from "@asd14/ui"
import { Example } from "@self/features/example/index.tsx"
import { ComponentTokens } from "@self/ui/component-tokens/index.tsx"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import { findCommentSummary } from "@self/utils/source.ts"
import { useState } from "react"
import type { FC } from "react"

import { META } from "./meta.ts"
import dialogCss from "../../../../../src/ui/dialog/dialog.module.css?raw"
import dialogSource from "../../../../../src/ui/dialog/dialog.tsx?raw"

const DIALOG_SUMMARY = findCommentSummary(dialogSource, "Dialog")

const ControlledDialog: FC = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button
        variant="outline"
        onClick={() => {
          setIsOpen(true)
        }}>
        Open
      </Button>
      <Dialog title="Delete class" isOpen={isOpen} onChange={setIsOpen}>
        <p className="font-mono">Delete the class Person and its 3 links?</p>
        <div className="flex gap-2">
          <Button
            variant="destructive"
            onClick={() => {
              setIsOpen(false)
            }}>
            Delete
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              setIsOpen(false)
            }}>
            Cancel
          </Button>
        </div>
      </Dialog>
    </>
  )
}

const FooterDialog: FC = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button
        variant="outline"
        onClick={() => {
          setIsOpen(true)
        }}>
        Open
      </Button>
      <Dialog
        title="Rename class"
        isOpen={isOpen}
        onChange={setIsOpen}
        hasCloseButton={false}
        footer={
          <>
            <Button
              variant="secondary"
              onClick={() => {
                setIsOpen(false)
              }}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                setIsOpen(false)
              }}>
              Rename
            </Button>
          </>
        }>
        <p className="font-mono">Rename the class Person?</p>
      </Dialog>
    </>
  )
}

const DialogPage: FC = () => (
  <>
    <PageHeader title={META.title}>
      <InlineCode text={DIALOG_SUMMARY} />
    </PageHeader>
    <ComponentTokens modules={[dialogCss]} />
    <Example
      title="Controlled"
      description="Pass `isOpen` with `onChange`. Esc, a click outside and Close call `onChange(false)`."
      code={`
const [isOpen, setIsOpen] = useState(false)

<Button variant="outline" onClick={() => setIsOpen(true)}>
  Open
</Button>
<Dialog title="Delete class" isOpen={isOpen} onChange={setIsOpen}>
  <p>Delete the class Person and its 3 links?</p>
  <Button variant="destructive" onClick={() => setIsOpen(false)}>
    Delete
  </Button>
</Dialog>
`}>
      <ControlledDialog />
    </Example>
    <Example
      title="Footer"
      description="Pass `footer` for the buttons under a line, at the end. `hasCloseButton={false}` hides Close in the title row."
      code={`
<Dialog
  title="Rename class"
  isOpen={isOpen}
  onChange={setIsOpen}
  hasCloseButton={false}
  footer={
    <>
      <Button variant="secondary" onClick={() => setIsOpen(false)}>
        Cancel
      </Button>
      <Button onClick={() => setIsOpen(false)}>Rename</Button>
    </>
  }>
  <p>Rename the class Person?</p>
</Dialog>
`}>
      <FooterDialog />
    </Example>
  </>
)

export { DialogPage }
