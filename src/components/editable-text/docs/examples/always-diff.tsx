import { Button, EditableText, Field, FieldGroup } from "@asd14/ui"
import { useCallback, useState } from "react"
import type { FC } from "react"

const SUMMARIES = [
  "The kit draws every part on a grid of 8×16 cells",
  "The kit draws each part on a grid of cells, 8px wide and 16px tall",
]

const AlwaysDiff: FC = () => {
  const [summary, setSummary] = useState(SUMMARIES[0] ?? "")

  // Stands in for a WebSocket event: someone else saves the summary 3
  // seconds after the press, while the user types. A press takes the focus,
  // and leaving the field saves it, so the change cannot come at once
  const handleRemoteEdit = useCallback(() => {
    setTimeout(() => {
      setSummary(current =>
        current === SUMMARIES[1] ? (SUMMARIES[0] ?? "") : (SUMMARIES[1] ?? "")
      )
    }, 3000)
  }, [])

  return (
    <FieldGroup orientation="horizontal">
      <Field label="Summary">
        <EditableText
          label="Summary"
          value={summary}
          onChange={setSummary}
          diff="always"
        />
      </Field>
      <div>
        <Button variant="secondary" size="sm" onClick={handleRemoteEdit}>
          Edit the summary elsewhere in 3s
        </Button>
      </div>
    </FieldGroup>
  )
}

export { AlwaysDiff }
