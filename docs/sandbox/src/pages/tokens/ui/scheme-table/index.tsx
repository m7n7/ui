import { Table, useTheme, useThemeTokens } from "@asd14/ui"
import { Chip } from "@self/ui/chip/index.tsx"
import type { FC } from "react"

import { findSchemeTokens } from "../../utils/scheme-tokens.ts"
import { ROLES, HUES } from "../../utils/token-names.ts"
import css from "../tables.module.css"

type SchemeTableProps = {
  /** The tokens to list: the hues, the surfaces, the text, the roles, the on-roles or the syntax roles */
  group: "hues" | "surfaces" | "text" | "roles" | "onRoles" | "syntax"
}

// A palette token by name, with its chip
const paletteName = (name: string | undefined) =>
  name === undefined ? undefined : (
    <>
      <Chip background={name.startsWith("--") ? `var(${name})` : name} /> {name}
    </>
  )

/**
 * Show what each token of a group points to in the dark and the light scheme
 * of the theme in use, as a palette name with its chip. The roles add the
 * purpose of the token under its name.
 *
 * @example
 * <SchemeTable group="surfaces" />
 */
const SchemeTable: FC<SchemeTableProps> = ({ group }) => {
  const [{ theme }] = useTheme()
  const values = useThemeTokens()
  const namesOf = (prefix: string): string[] =>
    Object.keys(values).filter(name => name.startsWith(prefix))
  const rows = {
    hues: () =>
      findSchemeTokens(
        theme,
        HUES.map(hue => `--asd14-${hue}`)
      ),
    surfaces: () => findSchemeTokens(theme, namesOf("--asd14-bg-")),
    text: () => findSchemeTokens(theme, namesOf("--asd14-fg-")),
    roles: () =>
      findSchemeTokens(
        theme,
        ROLES.map(role => `--asd14-color-${role}`),
        { hasPurpose: true }
      ),
    onRoles: () =>
      findSchemeTokens(
        theme,
        ROLES.map(role => `--asd14-color-on-${role}`)
      ),
    syntax: () =>
      findSchemeTokens(theme, namesOf("--asd14-syntax-"), { hasPurpose: true }),
  }[group]()

  return (
    <Table>
      <thead>
        <tr>
          <th>Token</th>
          <th>Dark</th>
          <th>Light</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ name, dark, light, purpose }) => (
          <tr key={name}>
            <td className={css["name"]}>
              {name}
              {purpose === undefined ? undefined : (
                <span className={css["purpose"]}>{purpose}</span>
              )}
            </td>
            <td className={css["name"]}>{paletteName(dark)}</td>
            <td className={css["name"]}>{paletteName(light)}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  )
}

export { SchemeTable }
export type { SchemeTableProps }
