import {
  Button,
  CODE_FONTS,
  ColorSchemeSwitch,
  Combobox,
  Dialog,
  Label,
  PROSE_FONTS,
  Radio,
  RadioGroup,
  Tabs,
  THEME_NAMES,
  isCodeFont,
  isProseFont,
  isThemeName,
  useTheme,
} from "@asd14/ui"
import type { ProseFont, ThemeName } from "@asd14/ui"
import { Chip } from "@self/ui/chip/index.tsx"
import type { FC } from "react"

import css from "./index.module.css"
import { useSettings } from "../../hook.ts"
import { isGridStyle } from "../../hooks/use-grid-style/index.ts"

const THEME_LABELS: Record<ThemeName, string> = {
  "gruvbox": "Gruvbox",
  "gruvbox-material": "Gruvbox Material",
  "flexoki": "Flexoki",
  "melange": "Melange",
  "mutant": "Mutant",
}

const FONT_LABELS: Record<ProseFont, string> = {
  "monaspace-neon": "Monaspace Neon",
  "jetbrains-mono": "JetBrains Mono",
  "fira-code": "Fira Code",
  "inter": "Inter",
}

const SAME_AS_CODE = "same-as-code"

const STRIP_TOKENS = [
  "--asd14-color-accent",
  "--asd14-color-success",
  "--asd14-color-warning",
  "--asd14-color-error",
  "--asd14-color-info",
]

const GRID_STYLE_GROUPS = [
  {
    items: [
      { value: "lines", label: "Lines" },
      { value: "chessboard", label: "Chessboard" },
    ],
  },
]

/**
 * The settings of the sandbox, in two tabs. Theme: the theme, the code, body
 * and heading fonts. Grid: the style of the grid. Each field applies on
 * change.
 */
const SettingsDialog: FC = () => {
  const [{ isDialogOpen, gridStyle }, { setIsDialogOpen, setGridStyle }] =
    useSettings()
  const [
    { theme, isDarkMode, codeFont, bodyFont, headingFont },
    { setTheme, setCodeFont, setBodyFont, setHeadingFont },
  ] = useTheme()
  const colorScheme = isDarkMode ? "dark" : "light"

  const renderFontLabel = (font: ProseFont) =>
    font === "inter" ? (
      <span className={css["inter"]}>{FONT_LABELS[font]}</span>
    ) : (
      <span data-asd14-code-font={font}>{FONT_LABELS[font]}</span>
    )

  const proseRadios = [
    <Radio key={SAME_AS_CODE} value={SAME_AS_CODE}>
      <span data-asd14-code-font={codeFont}>Same as code</span>
    </Radio>,
    ...PROSE_FONTS.map(font => (
      <Radio key={font} value={font}>
        {renderFontLabel(font)}
      </Radio>
    )),
  ]

  const themeFields = (
    <div className={css["columns"]}>
      <div>
        <div className={css["column"]}>
          <RadioGroup
            label="Code font"
            value={codeFont}
            onChange={value => {
              if (isCodeFont(value)) {
                setCodeFont(value)
              }
            }}>
            {CODE_FONTS.map(font => (
              <Radio key={font} value={font}>
                {renderFontLabel(font)}
              </Radio>
            ))}
          </RadioGroup>
          <RadioGroup
            label="Body font"
            value={bodyFont ?? SAME_AS_CODE}
            onChange={value => {
              if (value === SAME_AS_CODE) {
                setBodyFont(undefined)
              } else if (isProseFont(value)) {
                setBodyFont(value)
              }
            }}>
            {proseRadios}
          </RadioGroup>
          <RadioGroup
            label="Heading font"
            value={headingFont ?? SAME_AS_CODE}
            onChange={value => {
              if (value === SAME_AS_CODE) {
                setHeadingFont(undefined)
              } else if (isProseFont(value)) {
                setHeadingFont(value)
              }
            }}>
            {proseRadios}
          </RadioGroup>
        </div>
        <div className={css["column"]}>
          <RadioGroup
            label="Theme"
            value={theme}
            onChange={value => {
              if (isThemeName(value)) {
                setTheme(value)
              }
            }}>
            {THEME_NAMES.map(name => (
              <Radio key={name} value={name}>
                <span className={css["themeOption"]}>
                  {THEME_LABELS[name]}
                  <span
                    className={css["strip"]}
                    data-asd14-theme={name}
                    data-asd14-color-scheme={colorScheme}>
                    {STRIP_TOKENS.map(token => (
                      <Chip key={token} background={`var(${token})`} />
                    ))}
                  </span>
                </span>
              </Radio>
            ))}
          </RadioGroup>
          <div>
            {/* The switch names itself to screen readers */}
            <span className={css["label"]} aria-hidden="true">
              Color scheme
            </span>
            <ColorSchemeSwitch />
          </div>
        </div>
      </div>
    </div>
  )

  const gridFields = (
    <div className={css["form"]}>
      <div>
        <Label htmlFor="settings-grid-style">Grid style</Label>
        <Combobox
          id="settings-grid-style"
          groups={GRID_STYLE_GROUPS}
          value={gridStyle}
          onChange={value => {
            if (isGridStyle(value)) {
              setGridStyle(value)
            }
          }}
        />
      </div>
    </div>
  )

  return (
    <Dialog
      title="Settings"
      footer={
        <>
          <Button
            variant="secondary"
            onClick={() => {
              setIsDialogOpen(false)
            }}>
            Close
          </Button>
          <Button
            disabled={true}
            title="Settings apply and save as you change them">
            Autosaved
          </Button>
        </>
      }
      isOpen={isDialogOpen}
      hasCloseButton={false}
      onChange={setIsDialogOpen}>
      <Tabs
        aria-label="Settings"
        tabs={[
          { value: "theme", label: "Theme", content: themeFields },
          { value: "grid", label: "Grid", content: gridFields },
        ]}
      />
    </Dialog>
  )
}

export { SettingsDialog }
