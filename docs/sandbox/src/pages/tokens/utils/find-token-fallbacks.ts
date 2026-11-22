type TokenFallback = {
  /** The custom property a rule reads, eg. `--asd14-code-keyword` */
  name: string
  /** The value the rule falls back to, eg. `var(--asd14-red)` */
  fallback: string
}

/**
 * Find each `var(<name>, <fallback>)` a rule reads, for the names that start
 * with a prefix, in the style sheets of the document. It finds a token no
 * theme declares, as a component reads it with a fallback. Names come once,
 * in the order the sheets first read them.
 *
 * @example
 * findTokenFallbacks("--asd14-code-")
 * // => [{ name: "--asd14-code-keyword", fallback: "var(--asd14-red)" }, …]
 */
const findTokenFallbacks = (prefix: string): TokenFallback[] => {
  const found = new Map<string, string>()

  // Read each `var(<prefix>…, …)` in a value, up to its closing parenthesis
  const readValue = (value: string): void => {
    let start = value.indexOf(`var(${prefix}`)

    while (start !== -1) {
      let depth = 0
      // Start at the parenthesis of `var(`, so the scan opens it first
      let end = start + 3

      for (; end < value.length; end++) {
        if (value[end] === "(") depth++
        if (value[end] === ")") depth--
        if (depth === 0) break
      }

      const inner = value.slice(start + 4, end)
      const comma = inner.indexOf(",")

      if (comma !== -1) {
        const name = inner.slice(0, comma).trim()

        if (!found.has(name)) found.set(name, inner.slice(comma + 1).trim())
      }

      start = value.indexOf(`var(${prefix}`, end)
    }
  }

  // A grouping rule (@media, @scope, @layer, @supports) holds more rules
  const walk = (rules: CSSRuleList): void => {
    for (const rule of rules) {
      if (rule instanceof CSSStyleRule) {
        for (const property of rule.style) {
          readValue(rule.style.getPropertyValue(property))
        }
      }

      if ("cssRules" in rule) walk(rule.cssRules as CSSRuleList)
    }
  }

  for (const sheet of document.styleSheets) {
    try {
      walk(sheet.cssRules)
    } catch {
      // A sheet from another origin hides its rules
    }
  }

  return [...found].map(([name, fallback]) => ({ name, fallback }))
}

export { findTokenFallbacks }
export type { TokenFallback }
