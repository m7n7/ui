import { Heading, Table } from "@asd14/ui"
import { Chip } from "@self/ui/chip/index.tsx"
import { useMemo } from "react"
import type { FC, ReactNode } from "react"

import css from "./index.module.css"
import {
  PALETTE_GRAYS,
  PALETTE_HUES,
  parseTheme,
} from "../../utils/parse-theme.ts"
import type { ThemeScheme } from "../../utils/parse-theme.ts"
import { ThemePreview } from "../theme-preview/index.tsx"

const SCHEME_LABELS: Record<ThemeScheme, string> = {
  both: "Both schemes",
  dark: "Dark",
  light: "Light",
}

/** A paragraph, with each URL in it as a link */
const linkURLs = (text: string): ReactNode[] =>
  text.split(/(https:\/\/\S+)/).map((part, index) =>
    part.startsWith("https://") ? (
      <a key={index} href={part}>
        {part}
      </a>
    ) : (
      part
    )
  )

type ThemeSectionProps = {
  /** The text of the theme's file, eg. `themes/flexoki.css` */
  source: string
}

/**
 * The theme in use: its summary, its 28 palette colors, the tokens it sets
 * beyond the palette, with the comment that says why, and a preview in both
 * schemes. The chips read the palette of the theme around them.
 *
 * @example
 * <ThemeSection source={flexokiCss} />
 */
const ThemeSection: FC<ThemeSectionProps> = ({ source }) => {
  const { summary, palette, overrides } = useMemo(
    () => parseTheme(source),
    [source]
  )

  const slot = (name: string) => (
    <span className="inline-flex gap-1">
      <Chip background={`var(--asd14-${name})`} />
      <code>{palette.get(name)}</code>
    </span>
  )

  return (
    <section className={css["base"]}>
      {summary.map(paragraph => (
        <p key={paragraph} className="m-0">
          {linkURLs(paragraph)}
        </p>
      ))}

      <Heading level={2}>Palette</Heading>
      <div className={css["palette"]}>
        <Table>
          <thead>
            <tr>
              <th>Gray</th>
              <th>Dark</th>
              <th>Light</th>
            </tr>
          </thead>
          <tbody>
            {PALETTE_GRAYS.map(gray => (
              <tr key={gray}>
                <td>{gray}</td>
                <td>{slot(`dark${gray}`)}</td>
                <td>{slot(`light${gray}`)}</td>
              </tr>
            ))}
          </tbody>
        </Table>
        <Table>
          <thead>
            <tr>
              <th>Hue</th>
              <th>Light</th>
              <th>Dark</th>
            </tr>
          </thead>
          <tbody>
            {PALETTE_HUES.map(hue => (
              <tr key={hue}>
                <td>{hue}</td>
                <td>{slot(`light-${hue}`)}</td>
                <td>{slot(`dark-${hue}`)}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>

      <Heading level={2}>Overrides</Heading>
      {overrides.length === 0 && (
        <p className="m-0">None: semantic.css maps the palette as it is.</p>
      )}
      {overrides.map(({ scheme, declarations }) => (
        <Table key={scheme}>
          <thead>
            <tr>
              <th>{SCHEME_LABELS[scheme]}</th>
              <th>Value</th>
              <th>Why</th>
            </tr>
          </thead>
          <tbody>
            {declarations.map(({ name, value, note }, index) => (
              <tr key={name}>
                <td>
                  <code>{name}</code>
                </td>
                <td>
                  <code>{value}</code>
                </td>
                {/* A comment that covers several tokens shows once */}
                <td>{note === declarations[index - 1]?.note ? "" : note}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      ))}

      <Heading level={2}>Preview</Heading>
      <div className={css["previews"]}>
        <ThemePreview scheme="dark" />
        <ThemePreview scheme="light" />
      </div>
    </section>
  )
}

export { ThemeSection }
export type { ThemeSectionProps }
