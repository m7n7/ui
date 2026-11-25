import { Table, useTheme, useThemeTokens } from "@asd14/ui"
import { Chip } from "@self/ui/chip/index.tsx"
import { useState, useLayoutEffect } from "react"
import type { FC } from "react"

import { findTokenFallbacks } from "../../utils/find-token-fallbacks.ts"
import type { TokenFallback } from "../../utils/find-token-fallbacks.ts"
import css from "../tables.module.css"

/**
 * Show each `--asd14-code-` token with its chip, its fallback and its value
 * for the theme in use.
 *
 * @example
 * <CodeTokensTable />
 */
const CodeTokensTable: FC = () => {
  const [{ theme }] = useTheme()
  const values = useThemeTokens()
  const [codeTokens, setCodeTokens] = useState<TokenFallback[]>([])

  useLayoutEffect(() => {
    setCodeTokens(findTokenFallbacks("--asd14-code-"))
  }, [theme])

  return (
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
            <td>{(values[name] ?? "") === "" ? "fallback" : values[name]}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  )
}

export { CodeTokensTable }
