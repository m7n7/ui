import { Button } from "@asd14/ui"
import { useControlledFields } from "@asd14/ui/hooks"
import { useState } from "react"
import type { FC } from "react"

type Settings = {
  theme: "dark" | "light"
  size: number
}

type SettingsPanelProps = {
  settings?: Partial<Settings>
  onChange?: (settings: Settings) => void
}

const SettingsPanel: FC<SettingsPanelProps> = ({ settings, onChange }) => {
  // [!code highlight:4]
  const [{ theme, size }, setSettings] = useControlledFields(settings, {
    defaultValue: { theme: "dark", size: 14 },
    onChange,
  })

  return (
    <div className="stack-1">
      <div className="flex gap-2">
        <Button
          onClick={() => {
            setSettings(previous => ({
              ...previous,
              theme: previous.theme === "dark" ? "light" : "dark",
            }))
          }}>
          Switch the theme
        </Button>
        <Button
          variant="secondary"
          onClick={() => {
            setSettings(previous => ({ ...previous, size: previous.size + 1 }))
          }}>
          Bigger
        </Button>
      </div>
      <pre>{`the panel shows theme ${theme.padEnd(5)} size ${String(size)}`}</pre>
    </div>
  )
}

const Fields: FC = () => {
  const [theme, setTheme] = useState<Settings["theme"]>("light")

  return (
    <div className="stack-1">
      <SettingsPanel
        settings={{ theme }} // [!code highlight]
        onChange={next => {
          setTheme(next.theme)
        }}
      />
      <pre>{`the parent holds theme ${theme}`}</pre>
    </div>
  )
}

export { Fields }
