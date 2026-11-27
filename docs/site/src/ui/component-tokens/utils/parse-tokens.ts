type TokenKind = "Public" | "Sets" | "Reads" | "Overrides"

type TokenRow = {
  token: string
  kind: TokenKind
  /** Reads and Overrides: the file that claims the token, eg. `system.css` */
  file: string | undefined
  /** Public: the fallback. Sets and Overrides: the value set. Reads: empty */
  value: string
}

type VariableCall = {
  token: string
  fallback: string | undefined
}

const KIND_ORDER: readonly TokenKind[] = [
  "Public",
  "Sets",
  "Overrides",
  "Reads",
]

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
 * Find each `--asd14-*` token a CSS text registers with `@property`, eg. a
 * token that every element reads with a fallback of its own.
 *
 * @example
 * findRegistrations("@property --asd14-x { syntax: \"*\"; inherits: false; }")
 * // => ["--asd14-x"]
 */
const findRegistrations = (css: string): string[] =>
  [...removeComments(css).matchAll(/@property\s+(--asd14-[\w-]+)/g)].flatMap(
    match => (match[1] === undefined ? [] : [match[1]])
  )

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
 * Find the file that claims each token: the first of `declarers` that
 * declares it, registers it, or reads it with a fallback, eg. a utility that
 * reads `--asd14-shadow-x` with its own default.
 *
 * @example
 * findClaims({ "system.css": "@property --asd14-x { inherits: false; }" })
 * // => Map { "--asd14-x" => "system.css" }
 */
const findClaims = (
  declarers: Readonly<Record<string, string>>
): Map<string, string> => {
  const claims = new Map<string, string>()

  for (const [file, text] of Object.entries(declarers)) {
    const tokens = [
      ...findDeclarations(text).keys(),
      ...findRegistrations(text),
      ...findVariableCalls(text)
        .filter(call => call.fallback !== undefined)
        .map(call => call.token),
    ]

    for (const token of tokens) {
      if (!claims.has(token)) {
        claims.set(token, file)
      }
    }
  }

  return claims
}

/**
 * Parse the CSS modules of a component into the rows of its token table.
 * `declarers` maps a file name to the CSS it contains, in the order of their
 * levels. A token no file claims is the component's own: Public, when the
 * module reads it with a fallback, else Sets. A token a file claims is one the
 * module Overrides, when it sets it, else one it Reads.
 *
 * @example
 * parseTokens(
 *   ["a { margin: var(--asd14-tag-gap, 0); --asd14-space-after: 0; }"],
 *   { "system.css": "@property --asd14-space-after { inherits: false; }" }
 * )
 * // => [
 * //   { token: "--asd14-tag-gap", kind: "Public", file: undefined, value: "0" },
 * //   { token: "--asd14-space-after", kind: "Overrides", file: "system.css", value: "0" },
 * // ]
 */
const parseTokens = (
  modules: readonly string[],
  declarers: Readonly<Record<string, string>>
): TokenRow[] => {
  const css = modules.join("\n")
  const sets = findDeclarations(css)
  const calls = findVariableCalls(css)
  const claims = findClaims(declarers)
  const rows = new Map<string, TokenRow>()

  // A token the module reads with a fallback is Public, even when a class of
  // the module also sets it
  for (const { token, fallback } of calls) {
    if (fallback !== undefined && !rows.has(token) && !claims.has(token)) {
      rows.set(token, {
        token,
        kind: "Public",
        file: undefined,
        value: fallback,
      })
    }
  }

  for (const [token, value] of sets) {
    if (!rows.has(token)) {
      const file = claims.get(token)

      rows.set(token, {
        token,
        kind: file === undefined ? "Sets" : "Overrides",
        file,
        value,
      })
    }
  }

  for (const { token } of calls) {
    if (!rows.has(token)) {
      const file = claims.get(token)

      rows.set(
        token,
        file === undefined
          ? { token, kind: "Public", file: undefined, value: "none" }
          : { token, kind: "Reads", file, value: "" }
      )
    }
  }

  return KIND_ORDER.flatMap(kind =>
    [...rows.values()].filter(row => row.kind === kind)
  )
}

export { findDeclarations, findRegistrations, findVariableCalls, parseTokens }
export type { TokenKind, TokenRow }
