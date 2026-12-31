import { Button, Drawer, Field, Form, TextInput } from "@mtnt/ui"
import { useState } from "react"
import type { FC } from "react"

const Footer: FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [name, setName] = useState("quotes")

  return (
    <>
      <Button
        variant="secondary"
        onClick={() => {
          setIsOpen(true)
        }}>
        Rename {name}
      </Button>
      <Drawer
        title="Rename"
        isOpen={isOpen}
        onChange={setIsOpen}
        footer={
          <>
            <Button
              variant="secondary"
              onClick={() => {
                setIsOpen(false)
              }}>
              Cancel
            </Button>
            {/* The footer sits outside of the form, so `form` names it */}
            <Button type="submit" form="rename">
              Save
            </Button>
          </>
        }>
        <Form
          id="rename"
          onFormSubmit={({ name: nextName }) => {
            setName(String(nextName))
            setIsOpen(false)
          }}>
          <Field label="Name">
            <TextInput name="name" defaultValue={name} />
          </Field>
        </Form>
      </Drawer>
    </>
  )
}

export { Footer }
