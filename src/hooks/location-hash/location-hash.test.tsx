import { strictEqual } from "node:assert"
import { afterEach, describe, test } from "node:test"
import { act, cleanup, render } from "@testing-library/react"
import type { FC } from "react"

import { useLocationHash } from "./location-hash.js"

// node:test does not define a global afterEach, so Testing Library cannot
// clean up after each test on its own
afterEach(() => {
  cleanup()
  window.history.replaceState(null, "", "#")
})

const Hash: FC = () => <output>{useLocationHash()}</output>

void describe("src/hooks/location-hash/location-hash :: useLocationHash :: valid", () => {
  void test("given [a URL with a hash] should [give the hash, with its #]", () => {
    window.history.replaceState(null, "", "#install")
    const { container } = render(<Hash />)

    strictEqual(container.textContent, "#install")
  })

  void test("given [a replaceState, then a hashchange event] should [render the new hash]", () => {
    const { container } = render(<Hash />)

    act(() => {
      window.history.replaceState(null, "", "#usage")
      window.dispatchEvent(new HashChangeEvent("hashchange"))
    })

    strictEqual(container.textContent, "#usage")
  })
})
