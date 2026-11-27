import { Button, Spinner } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const InAButton: FC = () => {
  const [isSaving, setIsSaving] = useState(false)

  return (
    <Button
      disabled={isSaving}
      onClick={() => {
        setIsSaving(true)
        setTimeout(() => {
          setIsSaving(false)
        }, 2000)
      }}>
      {isSaving ? <Spinner aria-label="Saving" /> : undefined}
      {isSaving ? "Saving" : "Save"}
    </Button>
  )
}

export { InAButton }
