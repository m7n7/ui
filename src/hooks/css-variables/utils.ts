/**
 * Find the names of the custom properties that start with a prefix, in the
 * style sheets of the document. Names come once, in the order the sheets first
 * set them. A sheet from another origin hides its rules, so its names stay out.
 *
 * @example
 * findCustomPropertyNames("--asd14-unit-")
 * // => ["--asd14-unit-column", "--asd14-unit-row"]
 */
const findCustomPropertyNames = (prefix: string): string[] => {
  const names = new Set<string>()

  // A grouping rule (@media, @scope, @layer, @supports) holds more rules
  const walk = (rules: CSSRuleList): void => {
    for (const rule of rules) {
      if (rule instanceof CSSStyleRule) {
        // The names are the indexed items of `style`
        for (const name of rule.style) {
          if (name.startsWith(prefix)) names.add(name)
        }
      }

      if (rule instanceof CSSGroupingRule) walk(rule.cssRules)
    }
  }

  for (const sheet of document.styleSheets) {
    try {
      walk(sheet.cssRules)
    } catch {
      // A sheet from another origin throws on `cssRules`
    }
  }

  return [...names]
}

export { findCustomPropertyNames }
