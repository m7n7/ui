import {
  Button,
  Field,
  FieldGroup,
  Form,
  FormActions,
  TextInput,
} from "@asd14/ui"
import { useCallback, useState } from "react"
import type { ChangeEvent, FC } from "react"

type Profile = { name: string; email: string; street: string; city: string }

const EMPTY: Profile = { name: "", email: "", street: "", city: "" }

const isProfileKey = (key: string): key is keyof Profile => key in EMPTY

const TwoGroups: FC = () => {
  const [profile, setProfile] = useState(EMPTY)

  // Each control's `name` is its key in the profile, so one handler serves
  // every Field
  const handleChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.currentTarget

    if (isProfileKey(name)) {
      setProfile(current => ({ ...current, [name]: value }))
    }
  }, [])

  const handleReset = useCallback(() => {
    setProfile(EMPTY)
  }, [])

  return (
    <Form className="max-width-md" orientation="horizontal">
      <FieldGroup legend="Profile">
        <Field label="Name">
          <TextInput
            name="name"
            placeholder="Ada Lovelace"
            value={profile.name}
            onChange={handleChange}
          />
        </Field>
        <Field label="Email">
          <TextInput
            name="email"
            placeholder="ada@example.com"
            value={profile.email}
            onChange={handleChange}
          />
        </Field>
      </FieldGroup>
      <FieldGroup legend="Address">
        <Field label="Street and number">
          <TextInput
            name="street"
            placeholder="12 St James's Square"
            value={profile.street}
            onChange={handleChange}
          />
        </Field>
        <Field label="City">
          <TextInput
            name="city"
            placeholder="London"
            value={profile.city}
            onChange={handleChange}
          />
        </Field>
      </FieldGroup>
      <FormActions>
        <Button type="submit">Save</Button>
        <Button variant="link" size="inline" onClick={handleReset}>
          Reset
        </Button>
      </FormActions>
    </Form>
  )
}

export { TwoGroups }
