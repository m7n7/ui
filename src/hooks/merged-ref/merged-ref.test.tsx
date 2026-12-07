import { strictEqual } from "node:assert"
import { afterEach, describe, test } from "node:test"
import { cleanup, render } from "@testing-library/react"
import { useRef } from "react"
import type { FC, RefObject } from "react"

import { useMergedRef } from "./merged-ref.js"

// node:test does not define a global afterEach, so Testing Library cannot
// clean up after each test on its own
afterEach(cleanup)

void describe("hooks/merged-ref :: useMergedRef :: valid", () => {
  void test("given [a ref object and a ref callback] should [give the element to both, and null when it leaves]", () => {
    const seen: (HTMLDivElement | null)[] = []
    let objectRef: RefObject<HTMLDivElement | null> | undefined

    const Joined: FC = () => {
      const ref = useRef<HTMLDivElement>(null)
      objectRef = ref

      return (
        <div
          ref={useMergedRef(ref, element => {
            seen.push(element)
          })}
        />
      )
    }

    const { container, unmount } = render(<Joined />)
    const element = container.querySelector("div")

    strictEqual(objectRef?.current, element)
    strictEqual(seen[0], element)

    unmount()

    strictEqual(objectRef.current, null)
    strictEqual(seen.at(-1), null)
  })
})

void describe("hooks/merged-ref :: useMergedRef :: edge", () => {
  void test("given [an undefined ref] should [skip it, and give the element to the others]", () => {
    let objectRef: RefObject<HTMLDivElement | null> | undefined

    const Joined: FC = () => {
      const ref = useRef<HTMLDivElement>(null)
      objectRef = ref

      return <div ref={useMergedRef(undefined, ref)} />
    }

    const { container } = render(<Joined />)

    strictEqual(objectRef?.current, container.querySelector("div"))
  })
})
