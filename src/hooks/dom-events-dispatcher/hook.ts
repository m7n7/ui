/* eslint-disable @typescript-eslint/no-unnecessary-type-parameters */

import { useCallback } from "react"

/**
 * Return a function that dispatches a custom event, with any payload, on
 * `window`.
 *
 * @param eventName - The name of the custom event to dispatch
 * @returns A callback function that dispatches the custom event
 *
 * @example
 * type LoginPayload = { userId: string; timestamp: number }
 *
 * const dispatchLoginEvent = useDomEventsDispatcher<LoginPayload>("login")
 * dispatchLoginEvent({ userId: "123", timestamp: Date.now() })
 *
 * // Listen with `window.addEventListener`:
 * window.addEventListener("login", (event) => {
 *   console.log("Login event received:", event.detail)
 *   // => { userId: "123", timestamp: 1234567890 }
 * })
 *
 * // Listen using `useDomEventsListener` hook:
 * useDomEventsListener({
 *   "login": (payload: LoginPayload) => {
 *     console.log("Login event received:", payload)
 *     // => { userId: "123", timestamp: 1234567890 }
 *   },
 * })
 */
const useDomEventsDispatcher = <T>(eventName: string) => {
  // Memoize the callback function to avoid unnecessary re-renders when
  // used as a dependency in other upstream components
  return useCallback(
    (payload: T) => {
      window.dispatchEvent(new CustomEvent(eventName, { detail: payload }))
    },
    [eventName]
  )
}

export { useDomEventsDispatcher }
