import { Radio, RadioGroup, isThemeName, useTheme } from "@asd14/ui"
import { Chip } from "@self/ui/chip/index.tsx"
import type { FC } from "react"

import css from "./index.module.css"

/** The roles an option shows, in its own theme */
const STRIP_TOKENS = [
  "--asd14-color-accent",
  "--asd14-color-success",
  "--asd14-color-warning",
  "--asd14-color-error",
  "--asd14-color-info",
]

/**
 * Radio group of the themes the `ThemeProvider` offers. Each option shows its
 * label, then its role colors in its own theme and the current scheme. A pick
 * applies on change.
 *
 * @example
 * <ThemeRadioGroup />
 */
const ThemeRadioGroup: FC = () => {
  const [{ theme, availableThemes, isDarkMode }, { setTheme }] = useTheme()

  return (
    <RadioGroup
      label="Theme"
      value={theme}
      onChange={value => {
        if (isThemeName(value)) {
          setTheme(value)
        }
      }}>
      {availableThemes.map(({ name, label }) => (
        <Radio key={name} value={name}>
          <span className={css["option"]}>
            {label}
            <span
              className={css["strip"]}
              data-asd14-theme={name}
              data-asd14-color-scheme={isDarkMode ? "dark" : "light"}>
              {STRIP_TOKENS.map(token => (
                <Chip key={token} background={`var(${token})`} />
              ))}
            </span>
          </span>
        </Radio>
      ))}
    </RadioGroup>
  )
}

export { ThemeRadioGroup }
