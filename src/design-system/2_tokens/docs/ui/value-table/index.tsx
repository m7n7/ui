import { Table, useThemeTokens } from "@mtnt/ui"
import type { FC } from "react"

import css from "../tables.module.css"
import { TokenValue } from "../token-value/index.tsx"

type ValueTableProps = {
  /** The token name prefixes to list, in order, eg. `--mtnt-unit-` */
  prefixes: string[]
}

/**
 * Show the value of each token that starts with one of the prefixes, for the
 * theme and the color scheme in use.
 *
 * @example
 * <ValueTable prefixes={["--mtnt-unit-", "--mtnt-font-"]} />
 */
const ValueTable: FC<ValueTableProps> = ({ prefixes }) => {
  const values = useThemeTokens()
  const names = Object.keys(values)

  return (
    <Table>
      <thead>
        <tr>
          <th>Token</th>
          <th>Value</th>
        </tr>
      </thead>
      <tbody>
        {prefixes
          .flatMap(prefix => names.filter(name => name.startsWith(prefix)))
          .map(name => (
            <tr key={name}>
              <td className={css["name"]}>{name}</td>
              <td>
                <TokenValue value={values[name] ?? ""} />
              </td>
            </tr>
          ))}
      </tbody>
    </Table>
  )
}

export { ValueTable }
export type { ValueTableProps }
