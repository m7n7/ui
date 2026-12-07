import type { FC } from "react"

import { THEME_RADIO_GROUP_LABELS } from "./labels.js"
import type { ThemeRadioGroupLabels } from "./labels.js"
import css from "./theme-radio-group.module.css"
import { Radio, RadioGroup } from "../../../../components/radio/radio.js"
import { Swatch } from "../../../../components/swatch/swatch.js"
import { useTheme } from "../../hooks/theme.js"

/** The roles an option shows, in its own theme */
const ROLE_TOKENS = [
  "--asd14-color-accent",
  "--asd14-color-success",
  "--asd14-color-warning",
  "--asd14-color-error",
  "--asd14-color-info",
]

type ThemeRadioGroupProps = {
  /**
   * The strings ThemeRadioGroup renders. Useful for i18n and screen readers.
   * A key left out uses its English default, from `THEME_RADIO_GROUP_LABELS`
   */
  labels?: Partial<ThemeRadioGroupLabels>
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
}

/**
 * A radio group of the themes the `ThemeProvider` offers. Each option shows
 * the theme's role colors, then its name.
 *
 * The colors take the option's theme in the current scheme. A pick applies on
 * change.
 *
 * @example
 * <ThemeRadioGroup />
 *
 * @see {@link ColorSchemeSwitch} to pick the color scheme
 */
const ThemeRadioGroup: FC<ThemeRadioGroupProps> = ({ labels, className }) => {
  const { name } = { ...THEME_RADIO_GROUP_LABELS, ...labels }
  const [{ theme, availableThemes, isDarkMode }, { setTheme }] = useTheme()

  return (
    <RadioGroup
      label={name}
      className={className}
      value={theme}
      onChange={setTheme}>
      {availableThemes.map(({ name: themeName, label }) => (
        <Radio key={themeName} value={themeName}>
          <span className={css["option"]}>
            <span
              className={css["swatches"]}
              data-asd14-theme={themeName}
              data-asd14-color-scheme={isDarkMode ? "dark" : "light"}>
              {ROLE_TOKENS.map(token => (
                <Swatch key={token} color={`var(${token})`} />
              ))}
            </span>
            {label}
          </span>
        </Radio>
      ))}
    </RadioGroup>
  )
}

ThemeRadioGroup.displayName = "ASD14ThemeRadioGroup"

export { ThemeRadioGroup }
export type { ThemeRadioGroupProps }
