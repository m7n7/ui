import { Box, Callout, CodeBlock, Heading, Table, useTheme } from "@asd14/ui"
import { Chip } from "@self/ui/chip/index.tsx"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import { useLayoutEffect, useRef, useState } from "react"
import type { FC } from "react"

import css from "./index.module.css"
import { META } from "./meta.ts"
import { ContrastTags } from "./ui/contrast-tags/index.tsx"
import { findContrastRatio } from "./utils/contrast.ts"
import { findDeclaredValue } from "./utils/find-declared-value.ts"
import { findTokenComments } from "./utils/find-token-comments.ts"
import { findTokenFallbacks } from "./utils/find-token-fallbacks.ts"
import type { TokenFallback } from "./utils/find-token-fallbacks.ts"
import { findTokenNames } from "./utils/find-tokens.ts"
import semanticSource from "../../../../../src/design-system/semantic.css?raw"

const STEPS = ["0-hard", "0", "0-soft", "1", "2", "3", "4"] as const

const HUES = [
  "red",
  "green",
  "yellow",
  "blue",
  "purple",
  "aqua",
  "orange",
] as const

// The 28 colors every theme sets, with the same names. Down the darks, then
// down the lights, runs from the darkest color to the brightest
const DARKS = STEPS.map(step => `--asd14-dark${step}`)
const LIGHTS = STEPS.map(step => `--asd14-light${step}`).toReversed()
const DARK_HUES = HUES.map(hue => `--asd14-dark-${hue}`)
const LIGHT_HUES = HUES.map(hue => `--asd14-light-${hue}`)

const ROLES = [
  "accent",
  "success",
  "warning",
  "error",
  "info",
  "important",
  "hover",
] as const

const CODE_SAMPLE = `const greet = (name: string) => \`Hello, \${name}\` // a comment`

type Tokens = Record<string, string>

const TOKEN_COMMENTS = findTokenComments(semanticSource)

const SCHEMES = ["dark", "light"] as const

// What a token points to in each scheme: a palette name, eg. `--asd14-light-red`,
// or a literal, eg. a hex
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

const TokensPage: FC = () => {
  const [{ theme, isDarkMode }] = useTheme()
  const rootRef = useRef<HTMLDivElement>(null)
  const [tokens, setTokens] = useState<Tokens>({})
  const [codeTokens, setCodeTokens] = useState<TokenFallback[]>([])
  const [schemeTokens, setSchemeTokens] = useState<
    Record<"hues" | "surfaces" | "text" | "roles" | "onRoles", SchemeToken[]>
  >({ hues: [], surfaces: [], text: [], roles: [], onRoles: [] })

  // Read the values again after a theme or a color scheme change. The root
  // sets its attributes in the same commit, so the values are the new ones
  useLayoutEffect(() => {
    const root = rootRef.current

    if (root === null) return

    const style = getComputedStyle(root)
    const next: Tokens = {}

    for (const name of findTokenNames("--asd14-")) {
      const value = style.getPropertyValue(name).trim()

      // A token of another theme has no value here
      if (value !== "") next[name] = value
    }

    setTokens(next)
    setCodeTokens(findTokenFallbacks("--asd14-code-"))
    const toSchemeTokens = (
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
    const namesOf = (prefix: string) =>
      Object.keys(next).filter(name => name.startsWith(prefix))

    setSchemeTokens({
      hues: toSchemeTokens(HUES.map(hue => `--asd14-${hue}`)),
      surfaces: toSchemeTokens(namesOf("--asd14-bg-")),
      text: toSchemeTokens(namesOf("--asd14-fg-")),
      roles: toSchemeTokens(
        ROLES.map(role => `--asd14-color-${role}`),
        { hasPurpose: true }
      ),
      onRoles: toSchemeTokens(ROLES.map(role => `--asd14-color-on-${role}`)),
    })
  }, [theme, isDarkMode])

  const names = Object.keys(tokens)
  const findNames = (prefix: string): string[] =>
    names.filter(name => name.startsWith(prefix))
  const findValue = (name: string): string => tokens[name] ?? ""
  const findRatio = (foreground: string, background: string) =>
    findContrastRatio(findValue(foreground), findValue(background))

  // A palette color: its chip left of its value. The palette sits on the
  // theme element, so the chip resolves the same in either scheme
  const paletteTable = (tokenNames: string[]) => (
    <Table className={css["palette"]}>
      <thead>
        <tr>
          <th>Token</th>
          <th>Value</th>
        </tr>
      </thead>
      <tbody>
        {tokenNames.map(name => (
          <tr key={name}>
            <td className={css["name"]}>{name}</td>
            <td>
              <Chip background={`var(${name})`} /> {findValue(name)}
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  )

  // Two tables side by side, each under its own heading
  const pairOf = (
    left: { title: string; names: string[] },
    right: { title: string; names: string[] }
  ) => (
    <div className={css["pair"]}>
      {[left, right].map(({ title, names: tokenNames }) => (
        <div key={title} className="grid gap-1">
          <Heading level={3}>{title}</Heading>
          {paletteTable(tokenNames)}
        </div>
      ))}
    </div>
  )

  // A palette token by name, with its chip
  const paletteName = (name: string | undefined) =>
    name === undefined ? undefined : (
      <>
        <Chip background={name.startsWith("--") ? `var(${name})` : name} />{" "}
        {name}
      </>
    )

  const schemeTable = (title: string, rows: SchemeToken[]) => (
    <Table>
      <thead>
        <tr>
          <th>{title}</th>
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

  const rowsOf = (prefixes: string[]) =>
    prefixes.flatMap(findNames).map(name => (
      <tr key={name}>
        <td className={css["name"]}>{name}</td>
        <td>{findValue(name)}</td>
      </tr>
    ))

  const table = (prefixes: string[]) => (
    <Table>
      <thead>
        <tr>
          <th>Token</th>
          <th>Value</th>
        </tr>
      </thead>
      <tbody>{rowsOf(prefixes)}</tbody>
    </Table>
  )

  return (
    <div ref={rootRef} className="grid gap-2">
      <PageHeader title={META.title}>
        <InlineCode text="The colors and other tokens of the design system, read from the style sheets and shown for the current theme and color scheme. Change either in the settings." />
      </PageHeader>

      <section className="grid gap-1">
        <Heading level={2}>Palette</Heading>
        {pairOf(
          { title: "Darks", names: DARKS },
          { title: "Lights", names: LIGHTS }
        )}
        {pairOf(
          { title: "Dark hues", names: DARK_HUES },
          { title: "Light hues", names: LIGHT_HUES }
        )}
      </section>

      <section className="grid gap-1">
        <Heading level={2}>Hues of the scheme</Heading>
        {schemeTable("Token", schemeTokens.hues)}
      </section>

      <section className="grid gap-1">
        <Heading level={2}>Surfaces and text</Heading>
        <Heading level={3}>Surfaces</Heading>
        {schemeTable("Token", schemeTokens.surfaces)}
        <Heading level={3}>Text</Heading>
        {schemeTable("Token", schemeTokens.text)}
      </section>

      <section className="grid gap-1">
        <Heading level={2}>Contrast</Heading>
        <p className="m-0 text-secondary">
          <InlineCode text="A cell is a text color, its row, on a surface, its column, drawn in those colors and labelled with their contrast. Names leave out the `--asd14-` prefix, to fit 80 columns." />
        </p>
        <Table>
          <thead>
            <tr>
              <th>Text</th>
              {findNames("--asd14-bg-").map(bg => (
                <th key={bg} className={css["name"]}>
                  {bg.replace("--asd14-", "")}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {findNames("--asd14-fg-").map(fg => (
              <tr key={fg}>
                <td className={css["name"]}>{fg.replace("--asd14-", "")}</td>
                {findNames("--asd14-bg-").map(bg => (
                  <td key={bg}>
                    <ContrastTags
                      foreground={`var(${fg})`}
                      background={`var(${bg})`}
                      ratio={findRatio(fg, bg)}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </Table>
        <Callout variant="note" title="WCAG 2.2">
          <ul className="m-0">
            <li>4.5:1 for text (AA)</li>
            <li>
              3:1 for large text and UI parts such as borders and icons (AA)
            </li>
            <li>7:1 for text (AAA)</li>
            <li>A &quot;low&quot; tag marks a cell under 4.5:1</li>
          </ul>
        </Callout>
      </section>

      <section className="grid gap-1">
        <Heading level={2}>Roles</Heading>
        <Heading level={3}>Roles</Heading>
        {schemeTable("Token", schemeTokens.roles)}
        <Heading level={3}>On roles</Heading>
        <p className="m-0 text-secondary">
          <InlineCode text={TOKEN_COMMENTS["--asd14-color-on-accent"] ?? ""} />
        </p>
        {schemeTable("Token", schemeTokens.onRoles)}
      </section>

      <section className="grid gap-1">
        <Heading level={2}>Roles in use</Heading>
        <p className="m-0 text-secondary">
          <InlineCode text="A role is a fill with its on-role text, or a text color on a surface. Each cell is drawn in the pair's colors and labelled with their contrast. Names leave out the `--asd14-color-` prefix. The matrix splits in two to fit 80 columns. The thresholds are in the note under Contrast." />
        </p>
        <Heading level={3}>As a fill</Heading>
        <Table>
          <thead>
            <tr>
              <th>Role</th>
              <th>on-role on role</th>
            </tr>
          </thead>
          <tbody>
            {ROLES.map(role => (
              <tr key={role}>
                <td className={css["name"]}>{role}</td>
                <td>
                  <ContrastTags
                    foreground={`var(--asd14-color-on-${role})`}
                    background={`var(--asd14-color-${role})`}
                    ratio={findRatio(
                      `--asd14-color-on-${role}`,
                      `--asd14-color-${role}`
                    )}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
        <Heading level={3}>As text</Heading>
        <Table>
          <thead>
            <tr>
              <th>Role</th>
              {findNames("--asd14-bg-").map(bg => (
                <th key={bg} className={css["name"]}>
                  {bg.replace("--asd14-", "")}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROLES.map(role => (
              <tr key={role}>
                <td className={css["name"]}>{role}</td>
                {findNames("--asd14-bg-").map(bg => (
                  <td key={bg}>
                    {/* hover is a fill: it is not text on a surface */}
                    {role === "hover" ? undefined : (
                      <ContrastTags
                        foreground={`var(--asd14-color-${role})`}
                        background={`var(${bg})`}
                        ratio={findRatio(`--asd14-color-${role}`, bg)}
                      />
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </Table>
      </section>

      <section className="grid gap-1">
        <Heading level={2}>Code</Heading>
        <Table>
          <thead>
            <tr>
              <th aria-label="Color" />
              <th>Token</th>
              <th>Fallback</th>
              <th>Value</th>
            </tr>
          </thead>
          <tbody>
            {codeTokens.map(({ name, fallback }) => (
              <tr key={name}>
                <td>
                  <Chip background={`var(${name}, ${fallback})`} />
                </td>
                <td className={css["name"]}>{name}</td>
                <td className={css["name"]}>{fallback}</td>
                {/* A theme sets a code token only to change its fallback */}
                <td>{findValue(name) === "" ? "fallback" : findValue(name)}</td>
              </tr>
            ))}
          </tbody>
        </Table>
        <Box>
          <CodeBlock language="ts">{CODE_SAMPLE}</CodeBlock>
        </Box>
      </section>

      <section className="grid gap-1">
        <Heading level={2}>Grid and type</Heading>
        {table(["--asd14-unit-", "--asd14-font-"])}
      </section>

      <section className="grid gap-1">
        <Heading level={2}>Lines and shape</Heading>
        {table([
          "--asd14-border-",
          "--asd14-radius-",
          "--asd14-shadow-",
          "--asd14-focus-",
          "--asd14-transition-",
        ])}
      </section>
    </div>
  )
}

export { TokensPage }
