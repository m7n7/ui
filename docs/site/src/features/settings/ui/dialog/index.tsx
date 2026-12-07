import {
  Button,
  ColorSchemeSwitch,
  Combobox,
  Dialog,
  Label,
  Radio,
  RadioGroup,
  Tabs,
  ThemeRadioGroup,
  isCodeFont,
  isProseFont,
  useTheme,
} from "@asd14/ui"
import type { AvailableFont } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

import css from "./index.module.css"
import { useSettings } from "../../hook.ts"
import { isGridStyle } from "../../hooks/use-grid-style/index.ts"

const SAME_AS_CODE = "same-as-code"

const GRID_STYLE_GROUPS = [
  {
    items: [
      { value: "lines", label: "Lines" },
      { value: "chessboard", label: "Chessboard" },
    ],
  },
]

/**
 * The settings of the docs site, in two tabs. Theme: the theme, the code, body
 * and heading fonts. Grid: the style of the grid. Each field applies on
 * change.
 */
const SettingsDialog: FC = () => {
  const [{ isDialogOpen, gridStyle }, { setIsDialogOpen, setGridStyle }] =
    useSettings()
  const [tab, setTab] = useState<"theme" | "grid">("theme")
  const [
    {
      codeFont,
      availableCodeFonts,
      bodyFont,
      headingFont,
      availableProseFonts,
    },
    { setCodeFont, setBodyFont, setHeadingFont },
  ] = useTheme()

  // Each font's label, drawn in the font
  const renderFontLabel = ({ name, label }: AvailableFont) =>
    name === "inter" ? (
      <span className={css["inter"]}>{label}</span>
    ) : (
      <span data-asd14-code-font={name}>{label}</span>
    )

  const proseRadios = [
    <Radio key={SAME_AS_CODE} value={SAME_AS_CODE}>
      <span data-asd14-code-font={codeFont}>Same as code</span>
    </Radio>,
    ...availableProseFonts.map(font => (
      <Radio key={font.name} value={font.name}>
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
            {availableCodeFonts.map(font => (
              <Radio key={font.name} value={font.name}>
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
          <ThemeRadioGroup />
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
        value={tab}
        onChange={setTab}
        tabs={[
          { value: "theme", label: "Theme", content: themeFields },
          { value: "grid", label: "Grid", content: gridFields },
        ]}
      />
    </Dialog>
  )
}

export { SettingsDialog }
