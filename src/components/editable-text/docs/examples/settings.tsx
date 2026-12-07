import { Button, EditableText, Field, FieldGroup } from "@asd14/ui"
import { useCallback, useState } from "react"
import type { FC } from "react"

type Profile = { name: string; email: string; summary: string }

type ProfileKey = keyof Profile

const FIELDS: { key: ProfileKey; label: string }[] = [
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
  { key: "summary", label: "Summary" },
]

const SUMMARIES = [
  "Writes the first program for the Analytical Engine",
  "Writes the first published program, for Babbage's Analytical Engine",
]

type SettingFieldProps = {
  name: ProfileKey
  label: string
  value: string
  onChange: (name: ProfileKey, value: string) => void
}

const SettingField: FC<SettingFieldProps> = ({
  name,
  label,
  value,
  onChange,
}) => {
  const handleChange = useCallback(
    (text: string) => {
      onChange(name, text)
    },
    [name, onChange]
  )

  return (
    <Field label={label}>
      <EditableText label={label} value={value} onChange={handleChange} />
    </Field>
  )
}

const Settings: FC = () => {
  const [profile, setProfile] = useState<Profile>({
    name: "Ada Lovelace",
    email: "ada@example.com",
    summary: SUMMARIES[0] ?? "",
  })

  const handleChange = useCallback((name: ProfileKey, value: string) => {
    setProfile(current => ({ ...current, [name]: value }))
  }, [])

  // Stands in for a WebSocket event: someone else saves the summary 3
  // seconds after the press, while the user types. A press takes the focus,
  // and leaving the field saves it, so the change cannot come at once
  const handleRemoteEdit = useCallback(() => {
    setTimeout(() => {
      setProfile(current => ({
        ...current,
        summary:
          current.summary === SUMMARIES[1]
            ? (SUMMARIES[0] ?? "")
            : (SUMMARIES[1] ?? ""),
      }))
    }, 3000)
  }, [])

  return (
    <FieldGroup orientation="horizontal">
      {FIELDS.map(({ key, label }) => (
        <SettingField
          key={key}
          name={key}
          label={label}
          value={profile[key]}
          onChange={handleChange}
        />
      ))}
      <div>
        <Button variant="secondary" size="sm" onClick={handleRemoteEdit}>
          Edit the summary elsewhere in 3s
        </Button>
      </div>
    </FieldGroup>
  )
}

export { Settings }
