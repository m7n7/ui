import type { ReactNode } from "react"
import { parse } from "sugar-high/core"
import type { ParseOptions } from "sugar-high/core"
import * as cssLanguage from "sugar-high/lang/css"
import * as diffLanguage from "sugar-high/lang/diff"
import * as jsonLanguage from "sugar-high/lang/json"
import * as shellLanguage from "sugar-high/lang/shell"
import * as typescriptLanguage from "sugar-high/lang/typescript"

import css from "./syntax.module.css"

type CodeLanguage = "tsx" | "ts" | "jsx" | "js" | "css" | "json" | "sh" | "diff"

type CodeLine = ReturnType<typeof parse>["lines"][number]

// The TypeScript config also reads JavaScript, JSX and TSX
const PARSE_OPTIONS_BY_LANGUAGE: Record<CodeLanguage, ParseOptions> = {
  tsx: typescriptLanguage,
  ts: typescriptLanguage,
  jsx: typescriptLanguage,
  js: typescriptLanguage,
  css: cssLanguage,
  json: jsonLanguage,
  sh: shellLanguage,
  diff: diffLanguage,
}

/**
 * Parse code into its lines, each a list of tokens of the language, eg. a
 * keyword or a string.
 *
 * @example
 * parseCode("const a = 1", "ts")[0]?.tokens[0]
 * // => { type: "keyword", value: "const" }
 */
const parseCode = (code: string, language: CodeLanguage): readonly CodeLine[] =>
  parse(code, PARSE_OPTIONS_BY_LANGUAGE[language]).lines

/**
 * Render the tokens of a line as spans, each in the color of its syntax role,
 * eg. `--asd14-syntax-keyword`.
 *
 * @example
 * <code>{toTokenSpans(parseCode("const a = 1", "ts")[0]?.tokens ?? [])}</code>
 */
const toTokenSpans = (tokens: CodeLine["tokens"]): ReactNode[] =>
  tokens.map((token, index) => (
    // The tokens of a line never reorder

    <span key={index} className={css[token.type]}>
      {token.value}
    </span>
  ))

export { parseCode, toTokenSpans }
export type { CodeLanguage, CodeLine }
