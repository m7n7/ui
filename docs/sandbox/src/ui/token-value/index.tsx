import { useTheme } from "@asd14/ui"
import { usePortalContainer } from "@asd14/ui/hooks"
import { Chip } from "@self/ui/chip/index.tsx"
import type { FC } from "react"

type TokenValueProps = {
  /**
   * A CSS value, eg. `#a89984` or `16px`, a token's name, eg.
   * `--asd14-dark0`, or a reference to one, eg. `var(--asd14-bg-primary)`
   */
  value: string
}

const TOKEN_NAME = /^--asd14-[\w-]+$/
const TOKEN_REFERENCE = /^var\(\s*(--asd14-[\w-]+)\s*[,)]/

// Keywords CSS takes as a color, though they draw none of their own
const COLORLESS_KEYWORDS = new Set([
  "inherit",
  "initial",
  "unset",
  "revert",
  "revert-layer",
  "currentcolor",
  "transparent",
])

/**
 * Find the token a value names or references.
 *
 * @example
 * findToken("var(--asd14-bg-primary)") // => "--asd14-bg-primary"
 * findToken("--asd14-dark0") // => "--asd14-dark0"
 * findToken("16px") // => undefined
 */
const findToken = (value: string): string | undefined =>
  TOKEN_NAME.test(value) ? value : TOKEN_REFERENCE.exec(value)?.[1]

/**
 * Check whether a resolved CSS value draws a color. `CSS.supports` takes any
 * value with a `var()` inside, so a value that still has one, eg. in a
 * `calc()`, is not a color here.
 *
 * @example
 * isColor("#a89984") // => true
 * isColor("16px") // => false
 * isColor("calc(var(--asd14-unit-row) / 2)") // => false
 */
const isColor = (value: string): boolean =>
  value !== "" &&
  !value.includes("var(") &&
  !COLORLESS_KEYWORDS.has(value.toLowerCase()) &&
  CSS.supports("color", value)

/**
 * Resolve a `calc()` of lengths to pixels, eg. `calc(8px / 0.6)`. The browser
 * keeps the `calc()` in a custom property it does not know as a length, so a
 * probe element takes it as its width. A value that is no length, or that
 * still has a `var()`, resolves to `undefined`.
 *
 * @example
 * resolveLength("calc(8px / 0.6)", document.body) // => "13.333px"
 * resolveLength("150ms ease", document.body) // => undefined
 */
const resolveLength = (
  value: string,
  container: Element
): string | undefined => {
  if (!value.startsWith("calc(") || value.includes("var(")) {
    return undefined
  }

  const probe = document.createElement("span")

  probe.style.position = "absolute"
  // A layout rounds a width to 1/64px. A thousand times the value keeps 3
  // exact decimals after the division
  probe.style.width = `calc(${value} * 1000)`

  // The style drops a value that is no length
  if (probe.style.width === "") {
    return undefined
  }

  container.append(probe)
  const pixels = Number.parseFloat(getComputedStyle(probe).width) / 1000
  probe.remove()

  return `${Number(pixels.toFixed(3))}px`
}

/**
 * Show a value as written, with a chip of its color before it when it is
 * one. A `calc()` of lengths shows in pixels. A token, or a reference to one, takes the chip of its value in the
 * theme and the color scheme in use.
 *
 * @example
 * <TokenValue value="var(--asd14-bg-tertiary)" />
 * <TokenValue value="16px" />
 */
const TokenValue: FC<TokenValueProps> = ({ value }) => {
  // Renders again after a theme or a color scheme change
  useTheme()
  const { container } = usePortalContainer()
  const token = findToken(value)
  const resolved =
    token === undefined
      ? value
      : container
        ? getComputedStyle(container).getPropertyValue(token).trim()
        : ""

  if (isColor(resolved)) {
    return (
      <>
        <Chip background={token === undefined ? value : `var(${token})`} />{" "}
        {value}
      </>
    )
  }

  return <>{(container && resolveLength(value, container)) ?? value}</>
}

export { TokenValue }
export type { TokenValueProps }
