import { match, strictEqual } from "node:assert"
import { render } from "@testing-library/react"
import { Component } from "react"
import type { ReactNode } from "react"

/** Catch an error a child throws, and render nothing in its place */
class Boundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  static getDerivedStateFromError() {
    return { hasError: true }
  }

  override state = { hasError: false }

  override render() {
    const { children } = this.props
    const { hasError } = this.state

    return hasError ? null : children
  }
}

type RenderThrowingFn = (ui: ReactNode, expected: string | RegExp) => void

/**
 * Render a tree that must throw one error, and fail unless its message matches
 * `expected`: equals a string, or matches a regexp.
 *
 * React logs each error an error boundary catches, with its stack. This logs
 * the expected error as one line, marked intentional, and any other error with
 * its stack.
 *
 * @example
 * import { renderThrowing } from "../../../../.node-test/utils/render-throwing.js"
 *
 * renderThrowing(<Base />, "The keyboard needs a KeyboardProvider above it")
 * // logs: Intentional error, caught by Boundary: The keyboard needs a …
 */
const renderThrowing: RenderThrowingFn = (ui, expected) => {
  const messages: string[] = []
  const isExpected = (message: string) =>
    typeof expected === "string" ? message === expected : expected.test(message)

  render(<Boundary>{ui}</Boundary>, {
    onCaughtError: error => {
      const message = error instanceof Error ? error.message : String(error)

      messages.push(message)

      if (isExpected(message)) {
        console.info(`Intentional error, caught by Boundary: ${message}`)
      } else {
        console.error(error)
      }
    },
  })

  strictEqual(
    messages.length,
    1,
    `Expected one error, caught ${messages.length}`
  )

  const [message = ""] = messages

  if (typeof expected === "string") {
    strictEqual(message, expected)
  } else {
    match(message, expected)
  }
}

export { renderThrowing }
export type { RenderThrowingFn }
