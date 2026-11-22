/**
 * Find the declared text of a custom property, in the style rule with exactly
 * that selector, in the style sheets of the document. It reads the source, not
 * the computed value, so a `var()` keeps the name it points to. The last such
 * rule wins, as in the cascade.
 *
 * @example
 * findDeclaredValue('[data-asd14-color-scheme="dark"]', "--asd14-red")
 * // => "var(--asd14-light-red)"
 */
const findDeclaredValue = (
  selector: string,
  name: string
): string | undefined => {
  let found: string | undefined

  // A grouping rule (@media, @scope, @layer, @supports) holds more rules
  const walk = (rules: CSSRuleList): void => {
    for (const rule of rules) {
      if (rule instanceof CSSStyleRule && rule.selectorText === selector) {
        const value = rule.style.getPropertyValue(name).trim()

        if (value !== "") found = value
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

  return found
}

export { findDeclaredValue }
