import { findDeclaredValue } from "./find-declared-value.ts"
import { TOKEN_COMMENTS } from "./token-comments.ts"

const SCHEMES = ["dark", "light"] as const

/**
 * What a token points to in each scheme: a palette name, eg.
 * `--asd14-light-red`, or a literal, eg. a hex.
 */
type SchemeToken = { name: string; purpose?: string } & Record<
  (typeof SCHEMES)[number],
  string | undefined
>

// The name inside a plain `var(<name>)`, eg. "--asd14-light-red", or the value
const findVariableName = (value: string | undefined): string | undefined =>
  value === undefined
    ? undefined
    : (/^var\((--[\w-]+)\)$/.exec(value)?.[1] ?? value)

// The declared value of a token for a theme and a scheme. The themes load
// after semantic.css, and the two-attribute selector is the most specific, so
// the first rule that declares the token wins
const findSchemeValue = (
  theme: string,
  scheme: string,
  name: string
): string | undefined => {
  for (const selector of [
    `[data-asd14-theme="${theme}"][data-asd14-color-scheme="${scheme}"]`,
    `[data-asd14-theme="${theme}"]`,
    `[data-asd14-color-scheme="${scheme}"]`,
    "[data-asd14-color-scheme]",
  ]) {
    const value = findDeclaredValue(selector, name)

    if (value !== undefined) return value
  }

  return undefined
}

/**
 * Find what each token points to in the dark and the light scheme of a theme.
 *
 * @example
 * findSchemeTokens("gruvbox", ["--asd14-color-accent"], { hasPurpose: true })
 * // => [{ name: "--asd14-color-accent", dark: "--asd14-dark-yellow", light: …, purpose: … }]
 */
const findSchemeTokens = (
  theme: string,
  tokenNames: string[],
  { hasPurpose = false } = {}
): SchemeToken[] =>
  tokenNames.map(name => {
    const [dark, light] = SCHEMES.map(scheme =>
      findVariableName(findSchemeValue(theme, scheme, name))
    )

    return {
      name,
      dark,
      light,
      purpose: hasPurpose ? TOKEN_COMMENTS[name] : undefined,
    }
  })

export { findSchemeTokens }
export type { SchemeToken }
