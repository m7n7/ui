import { Heading, Table } from "@asd14/ui"
import type { FC } from "react"

import css from "./index.module.css"
import { parseTokens } from "./utils/parse-tokens.ts"
import fontsCss from "../../../../../src/design-system/2_tokens/fonts.css?raw"
import semanticCss from "../../../../../src/design-system/2_tokens/semantic.css?raw"
import systemCss from "../../../../../src/design-system/2_tokens/system.css?raw"

type ComponentTokensProps = {
  /** The CSS text of each module of the component, from a `?raw` import */
  modules: readonly string[]
}

const DECLARERS = {
  "system.css": systemCss,
  "fonts.css": fontsCss,
  "semantic.css": semanticCss,
}

/**
 * List the tokens a component uses and where each gets its value. Public
 * tokens come first: a parent sets one to override its fallback. The tokens
 * the component sets follow, then the ones it reads.
 *
 * @example
 * import tagCss from "../../../../../src/components/tag/tag.module.css?raw"
 *
 * <ComponentTokens modules={[tagCss]} />
 */
const ComponentTokens: FC<ComponentTokensProps> = ({ modules }) => {
  const rows = parseTokens(modules, DECLARERS)

  if (rows.length === 0) {
    return undefined
  }

  return (
    <>
      <Heading level={2}>Tokens</Heading>
      <p>The tokens the component uses, and where each gets its value.</p>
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
            <th>From</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ token, kind, from }) => (
            <tr key={token}>
              <td>{token}</td>
              <td>{kind}</td>
              <td>{from}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  )
}

export { ComponentTokens }
export type { ComponentTokensProps }
