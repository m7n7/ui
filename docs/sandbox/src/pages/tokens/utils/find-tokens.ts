/**
 * Find the custom property names that start with a prefix, in the style sheets
 * of the document. It reads the CSS source, so a new token shows up without a
 * change to the page. Names come once, in the order the sheets first set them.
 *
 * @example
 * findTokenNames("--asd14-unit-")
 * // => ["--asd14-unit-column", "--asd14-unit-row"]
 */
const findTokenNames = (prefix: string): string[] => {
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

  return [...names]
}

export { findTokenNames }
