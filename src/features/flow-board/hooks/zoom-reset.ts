import { useEffect, useEffectEvent } from "react"

import { useFlowBoardCamera } from "./flow-board-camera.js"

/**
 * Zoom the board back to 100% on Ctrl+0, or ⌘0, while the pointer is over the board or
 * the focus is in it. Ctrl and the wheel zoom without the focus, so the key does too.
 */
const useZoomReset = (board: HTMLElement | null) => {
  const [{ zoom }, { setZoom }] = useFlowBoardCamera()

  const handleKeyDown = useEffectEvent((event: KeyboardEvent) => {
    const isReset = event.key === "0" && (event.ctrlKey || event.metaKey)
    const isInUse =
      board !== null &&
      (board.matches(":hover") || board.contains(document.activeElement))
    // At 100% the browser gets the key, and zooms the page back
    if (!isReset || !isInUse || zoom === 1) return

    event.preventDefault()
    setZoom(1)
  })

  useEffect(() => {
    const listener = (event: KeyboardEvent) => {
      handleKeyDown(event)
    }
    document.addEventListener("keydown", listener)

    return () => {
      document.removeEventListener("keydown", listener)
    }
  }, [])
}

export { useZoomReset }
