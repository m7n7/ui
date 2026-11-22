type TokenKind = "Public" | "Sets" | "Reads"

type TokenRow = {
  token: string
  kind: TokenKind
  /** Public: the fallback. Sets: the value. Reads: the declaring file */
  from: string
}

type VariableCall = {
  token: string
  fallback: string | undefined
}

const KIND_ORDER: readonly TokenKind[] = ["Public", "Sets", "Reads"]

const removeComments = (css: string): string =>
  css.replace(/\/\*[^]*?\*\//g, "")

const squeeze = (text: string): string => text.replace(/\s+/g, " ").trim()

/** Find the index of the `)` that closes the `(` before `start` */
const findClosingParen = (text: string, start: number): number => {
  let depth = 1

  for (let index = start; index < text.length; index++) {
    if (text[index] === "(") {
      depth++
    } else if (text[index] === ")" && --depth === 0) {
      return index
    }
  }

  return text.length
}

/**
 * Find each `--asd14-*` token a CSS text declares, with its first value.
 *
 * @example
 * findDeclarations("a { --asd14-x: 1px; }")
 * // => Map { "--asd14-x" => "1px" }
 */
const findDeclarations = (css: string): Map<string, string> => {
  const text = removeComments(css)
  const declarations = new Map<string, string>()

  for (const match of text.matchAll(/(?<=[{;\s])(--asd14-[\w-]+)\s*:/g)) {
    if (declarations.has(match[1] ?? "")) {
      continue
    }

    let depth = 0
    let end = match.index + match[0].length

    while (end < text.length) {
      const char = text[end]

      if (char === "(") {
        depth++
      } else if (char === ")") {
        depth--
      } else if (depth === 0 && (char === ";" || char === "}")) {
        break
      }

      end++
    }

    const name = match[1]

    if (name !== undefined) {
      declarations.set(
        name,
        squeeze(text.slice(match.index + match[0].length, end))
      )
    }
  }

  return declarations
}

/**
 * Find each outermost `var(--asd14-*)` call of a CSS text, with its fallback.
 * A call inside a fallback belongs to that fallback.
 *
 * @example
 * findVariableCalls("a { color: var(--asd14-x, var(--asd14-y)); }")
 * // => [{ token: "--asd14-x", fallback: "var(--asd14-y)" }]
 */
const findVariableCalls = (css: string): VariableCall[] => {
  const text = removeComments(css)
  const calls: VariableCall[] = []
  const pattern = /var\(\s*(--asd14-[\w-]+)\s*([,)])/g

  for (
    let match = pattern.exec(text);
    match !== null;
    match = pattern.exec(text)
  ) {
    const [, token, separator] = match

    if (token === undefined) {
      continue
    }

    if (separator === ",") {
      const start = match.index + match[0].length
      const end = findClosingParen(text, start)

      calls.push({ token, fallback: squeeze(text.slice(start, end)) })
      pattern.lastIndex = end
    } else {
      calls.push({ token, fallback: undefined })
    }
  }

  return calls
}

/**
 * Parse the CSS modules of a component into the rows of its token table:
 * Public tokens, then the tokens it Sets, then the ones it Reads. `declarers`
 * maps a file name to the CSS it contains. A token a module reads with a
 * fallback, that no declarer declares, is Public.
 *
 * @example
 * parseTokens(
 *   ["a { color: var(--asd14-tag-bg, var(--asd14-fg-primary)); }"],
 *   { "semantic.css": "x { --asd14-fg-primary: red; }" }
 * )
 * // => [{ token: "--asd14-tag-bg", kind: "Public", from: "var(--asd14-fg-primary)" }]
 */
const parseTokens = (
  modules: readonly string[],
  declarers: Readonly<Record<string, string>>
): TokenRow[] => {
  const css = modules.join("\n")
  const sets = findDeclarations(css)
  const declaredIn = new Map<string, string>()

  for (const [file, text] of Object.entries(declarers)) {
    for (const token of findDeclarations(text).keys()) {
      if (!declaredIn.has(token)) {
        declaredIn.set(token, file)
      }
    }
  }

  const rows = new Map<string, TokenRow>()
  const calls = findVariableCalls(css)

  // A token the module reads with a fallback is Public, even when a class of
  // the module also sets it
  for (const { token, fallback } of calls) {
    if (fallback !== undefined && !rows.has(token) && !declaredIn.has(token)) {
      rows.set(token, { token, kind: "Public", from: fallback })
    }
  }

  for (const [token, value] of sets) {
    if (!rows.has(token)) {
      rows.set(token, { token, kind: "Sets", from: value })
    }
  }

  for (const { token } of calls) {
    if (!rows.has(token)) {
      const file = declaredIn.get(token)

      rows.set(
        token,
        file === undefined
          ? { token, kind: "Public", from: "none" }
          : { token, kind: "Reads", from: file }
      )
    }
  }

  return KIND_ORDER.flatMap(kind =>
    [...rows.values()].filter(row => row.kind === kind)
  )
}

export { findDeclarations, findVariableCalls, parseTokens }
export type { TokenKind, TokenRow }
