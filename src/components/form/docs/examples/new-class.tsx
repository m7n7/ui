import { Button, Field, Form, FormActions, TextInput } from "@asd14/ui"
import { useCallback, useState } from "react"
import type { ChangeEvent, FC } from "react"

type Draft = { name: string; parent: string }

const EMPTY: Draft = { name: "", parent: "" }

const NewClass: FC = () => {
  const [draft, setDraft] = useState(EMPTY)
  const [isOpen, setIsOpen] = useState(true)
  const [saved, setSaved] = useState<string>()

  const handleNameChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const name = event.currentTarget.value
      setDraft(current => ({ ...current, name }))
    },
    []
  )

  const handleParentChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const parent = event.currentTarget.value
      setDraft(current => ({ ...current, parent }))
    },
    []
  )

  const handleSubmit = useCallback(() => {
    setSaved(draft.name)
    setDraft(EMPTY)
  }, [draft.name])

  const handleCancel = useCallback(() => {
    setIsOpen(false)
  }, [])

  const handleOpen = useCallback(() => {
    setIsOpen(true)
  }, [])

  const handleReset = useCallback(() => {
    setDraft(EMPTY)
  }, [])

  if (!isOpen) {
    return (
      <Button variant="secondary" onClick={handleOpen}>
        New class
      </Button>
    )
  }

  return (
    <Form
      className="max-width-md"
      orientation="horizontal"
      onFormSubmit={handleSubmit}>
      <Field label="Name">
        <TextInput
          name="name"
          placeholder="Person"
          value={draft.name}
          onChange={handleNameChange}
        />
      </Field>
      <Field label="Parent class">
        <TextInput
          name="parent"
          placeholder="Agent"
          value={draft.parent}
          onChange={handleParentChange}
        />
      </Field>
      <FormActions>
        <Button type="submit">Save</Button>
        <Button variant="secondary" onClick={handleCancel}>
          Cancel
        </Button>
        <Button variant="link" size="inline" onClick={handleReset}>
          Reset
        </Button>
      </FormActions>
      {saved !== undefined && <p role="status">Saved {saved}</p>}
    </Form>
  )
}

export { NewClass }
