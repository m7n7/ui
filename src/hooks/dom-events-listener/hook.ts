import { useEffect, useEffectEvent } from "react"

type CustomEvent<T extends Record<string, unknown> = Record<string, unknown>> =
  Event & {
    detail?: T
  }

type CustomEventHandlers = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [k: string]: (payload: any) => void
}

/**
 * Call each handler when `window` receives the custom event of its name.
 *
 * @param eventHandlers - An object mapping event names to their handler functions
 *
 * @example
 * useDomEventsListener({
 *   "custom-event": payload => console.log(payload),
 * })
 */
const useDomEventsListener = (eventHandlers: CustomEventHandlers) => {
  // A caller often passes a new object on each render. The listeners call the
  // latest handlers through this effect event, so a new object does not
  // re-add them
  const onEvent = useEffectEvent((name: string, event: CustomEvent) => {
    eventHandlers[name]?.(event.detail)
  })
  const eventNames = Object.keys(eventHandlers).join("\n")

  // Re-add the listeners only when the event names change
  useEffect(() => {
    const listeners = eventNames
      .split("\n")
      .filter(name => name !== "")
      .map(name => {
        const listener = (event: CustomEvent) => {
          onEvent(name, event)
        }
        window.addEventListener(name, listener)
        return { name, listener }
      })

    // Remove the listeners on unmount, and before the event names change
    return () => {
      listeners.forEach(({ name, listener }) => {
        window.removeEventListener(name, listener)
      })
    }
  }, [eventNames])
}

export { useDomEventsListener }
