import {
  EyeIcon,
  Heading,
  PencilIcon,
  Table,
  Tabs,
  useThemeTokens,
} from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

import css from "./index.module.css"
import { parseTokens } from "./utils/parse-tokens.ts"
import type { TokenRow } from "./utils/parse-tokens.ts"
import { TokenValue } from "../../../../../src/design-system/2_tokens/docs/ui/token-value/index.tsx"
import fontsCss from "../../../../../src/design-system/2_tokens/fonts.css?raw"
import semanticCss from "../../../../../src/design-system/2_tokens/semantic.css?raw"
import systemCss from "../../../../../src/design-system/2_tokens/system.css?raw"
import pixelCornersCss from "../../../../../src/design-system/6_utilities/pixel-corners.css?raw"
import shadowCss from "../../../../../src/design-system/6_utilities/shadow.css?raw"

type ComponentTokensProps = {
  /** The CSS text of each module of the component, from a `?raw` import */
  modules: readonly string[]
}

// The files a component takes tokens from: the token files in the order of
// their levels, see docs/decisions/06, then the utilities with tokens of
// their own
const SOURCES = [
  { file: "system.css", title: "Level 1, system", text: systemCss },
  { file: "fonts.css", title: "Level 1, fonts", text: fontsCss },
  { file: "semantic.css", title: "Level 3, semantic", text: semanticCss },
  { file: "shadow.css", title: "Utility", text: shadowCss },
  { file: "pixel-corners.css", title: "Utility", text: pixelCornersCss },
] as const

const DECLARERS = Object.fromEntries(
  SOURCES.map(({ file, text }) => [file, text])
)

// The tokens registered with `inherits: false`, eg. `--asd14-space-before`.
// Each element sets its own, so a value on the root says nothing
const PER_ELEMENT_TOKENS = new Set(
  SOURCES.flatMap(({ text }) =>
    [
      ...text.matchAll(
        /@property\s+(--asd14-[\w-]+)\s*\{[^}]*inherits:\s*false/g
      ),
    ].flatMap(match => (match[1] === undefined ? [] : [match[1]]))
  )
)

/**
 * Group the rows of a token table: the component's own tokens, then the ones
 * it reads or overrides, by the file that claims them.
 *
 * @example
 * groupRows([
 *   { token: "--asd14-tag-bg", kind: "Sets", file: undefined, value: "red" },
 *   { token: "--asd14-unit-row", kind: "Reads", file: "system.css", value: "" },
 * ])
 * // => { own: [{ token: "--asd14-tag-bg", … }], byFile: Map { "system.css" => [{ token: "--asd14-unit-row", … }] } }
 */
const groupRows = (rows: readonly TokenRow[]) => {
  const own = rows.filter(row => row.file === undefined)
  const byFile = new Map<string, TokenRow[]>()

  for (const row of rows) {
    if (row.file !== undefined) {
      byFile.set(row.file, [...(byFile.get(row.file) ?? []), row])
    }
  }

  return { own, byFile }
}

/**
 * List the tokens a component uses. Its own tokens come first: a parent sets
 * a Public one to override its fallback. The tokens of the token files and of
 * the utilities follow, grouped by the file that claims them. A component
 * Reads such a token, or Overrides it with a value of its own.
 *
 * @example
 * import tagCss from "../../../../../src/components/tag/tag.module.css?raw"
 *
 * <ComponentTokens modules={[tagCss]} />
 */
const ComponentTokens: FC<ComponentTokensProps> = ({ modules }) => {
  const values = useThemeTokens()
  const [pickedTab, setPickedTab] = useState<string | undefined>(undefined)
  const rows = parseTokens(modules, DECLARERS)

  if (rows.length === 0) {
    return undefined
  }

  const { own, byFile } = groupRows(rows)

  const ownTab =
    own.length === 0
      ? []
      : [
          {
            value: "own",
            label: `Own (${own.length})`,
            content: (
              <Table className={css["table"]}>
                <colgroup>
                  <col className={css["token"]} />
                  <col className={css["kind"]} />
                  <col />
                </colgroup>
                <thead>
                  <tr>
                    <th>Token</th>
                    <th>Kind</th>
                    <th>Value</th>
                  </tr>
                </thead>
                <tbody>
                  {own.map(({ token, kind, value }) => (
                    <tr key={token}>
                      <td>{token}</td>
                      <td>{kind}</td>
                      <td>
                        <TokenValue value={value} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            ),
          },
        ]

  const fileTabs = SOURCES.flatMap(({ file, title }) => {
    const fileRows = byFile.get(file) ?? []

    return fileRows.length === 0
      ? []
      : [
          {
            value: file,
            label: `${file} (${fileRows.length})`,
            content: (
              <>
                <p>{title}</p>
                <Table className={css["table"]}>
                  <colgroup>
                    <col className={css["token-with-use"]} />
                    <col />
                  </colgroup>
                  <thead>
                    <tr>
                      <th>Token</th>
                      <th>Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fileRows.map(({ token, kind, value }) => {
                      // An override shows the value the component sets, a
                      // read the value in the theme and the color scheme in
                      // use. A token each element sets, eg. a tone, has none
                      // to read
                      const shown =
                        kind === "Overrides"
                          ? value
                          : PER_ELEMENT_TOKENS.has(token)
                            ? undefined
                            : values[token]

                      return (
                        <tr key={token}>
                          <td>
                            {kind === "Overrides" ? (
                              <PencilIcon aria-label="Overrides" />
                            ) : (
                              <EyeIcon aria-label="Reads" />
                            )}{" "}
                            {token}
                          </td>
                          <td>
                            {shown ? (
                              <TokenValue value={shown} />
                            ) : (
                              "set on the element"
                            )}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </Table>
              </>
            ),
          },
        ]
  })

  const tabs = [...ownTab, ...fileTabs]
  // The first tab opens: the component's own tokens, else its first file. A
  // tab picked on another page opens the first one too
  const tab = tabs.some(item => item.value === pickedTab)
    ? pickedTab
    : tabs[0]?.value

  return (
    <>
      <Heading level={2}>Tokens</Heading>
      <p>
        The tokens of the component, then the ones it reads or overrides, by the
        file that claims them. <EyeIcon /> reads the token, <PencilIcon />{" "}
        overrides it.
      </p>
      <Tabs
        aria-label="Tokens"
        tabs={tabs}
        value={tab ?? ""}
        onChange={setPickedTab}
      />
    </>
  )
}

export { ComponentTokens }
export type { ComponentTokensProps }
