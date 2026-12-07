import { Button } from "@asd14/ui"
import { useLocalState } from "@asd14/ui/hooks"
import type { FC } from "react"

const KEY = "docs-use-local-state-fallback"

// [!code highlight:4]
const isLanguage = (value: unknown): value is string =>
  value === "en" || value === "ro" || value === "nl"

const LANGUAGE_PROPS = { isValid: isLanguage, defaultValue: "en" }

const Fallback: FC = () => {
  const [language, setLanguage] = useLocalState(KEY, LANGUAGE_PROPS)

  return (
    <div className="stack-1">
      <div className="flex gap-2">
        <Button
          onClick={() => {
            setLanguage("ro")
          }}>
          Set ro
        </Button>
        <Button
          variant="secondary"
          onClick={() => {
            setLanguage(undefined) // [!code highlight]
          }}>
          Set undefined
        </Button>
        <Button
          variant="secondary"
          onClick={() => {
            localStorage.setItem(KEY, JSON.stringify("xx"))
            window.dispatchEvent(new StorageEvent("storage", { key: KEY }))
          }}>
          Store xx
        </Button>
      </div>
      <pre>{`language ${language.padEnd(2)}`}</pre>
    </div>
  )
}

export { Fallback }
