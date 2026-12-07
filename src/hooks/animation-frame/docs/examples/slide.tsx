import { Button } from "@asd14/ui"
import { useAnimationFrame } from "@asd14/ui/hooks"
import { useCallback, useReducer } from "react"
import type { FC } from "react"

/** The last column the block reaches, on a track of 24 */
const LAST_COLUMN = 22
/** How long a slide runs, in milliseconds */
const DURATION = 600

type SlideState = {
  /** The column of the block's left edge, any fraction during a slide */
  column: number
  /** The slide in progress, or `undefined` at rest */
  slide:
    | {
        from: number
        to: number
        /** The time of the slide's first frame. `undefined` until that frame */
        startedAt: number | undefined
      }
    | undefined
}

type SlideAction =
  | { type: "slideTo"; column: number }
  /** One frame of a slide. The first frame starts it */
  | { type: "tick"; now: number }

const reduceSlide = (state: SlideState, action: SlideAction): SlideState => {
  switch (action.type) {
    case "slideTo": {
      return {
        ...state,
        slide: { from: state.column, to: action.column, startedAt: undefined },
      }
    }
    case "tick": {
      const { slide } = state
      if (slide === undefined) return state

      const startedAt = slide.startedAt ?? action.now
      const progress = Math.min((action.now - startedAt) / DURATION, 1)
      // Fast at first, slow at the end
      const eased = 1 - (1 - progress) ** 3

      return progress === 1
        ? { column: slide.to, slide: undefined }
        : {
            column: slide.from + (slide.to - slide.from) * eased,
            slide: { ...slide, startedAt },
          }
    }
  }
}

const Slide: FC = () => {
  const [state, dispatch] = useReducer(reduceSlide, {
    column: 0,
    slide: undefined,
  })
  const isSliding = state.slide !== undefined

  // `dispatch` keeps its identity, so `tick` does too
  // [!code highlight:5]
  const tick = useCallback((now: number) => {
    dispatch({ type: "tick", now })
  }, [])

  useAnimationFrame(tick, { isActive: isSliding })

  return (
    <div className="stack-1">
      <div
        className="bg-secondary"
        // eslint-disable-next-line react/forbid-dom-props -- a track of whole cells
        style={{ width: "calc(24 * var(--asd14-unit-column))" }}>
        <div
          className="bg-info"
          // eslint-disable-next-line react/forbid-dom-props -- the block's place follows the state, known at render
          style={{
            width: "calc(2 * var(--asd14-unit-column))",
            height: "var(--asd14-unit-row)",
            translate: `calc(${state.column} * var(--asd14-unit-column)) 0`,
          }}
        />
      </div>
      <div className="flex gap-2">
        <Button
          size="sm"
          onClick={() => {
            dispatch({ type: "slideTo", column: 0 })
          }}>
          Left
        </Button>
        <Button
          size="sm"
          onClick={() => {
            dispatch({ type: "slideTo", column: LAST_COLUMN })
          }}>
          Right
        </Button>
      </div>
      <pre>
        {`column   ${state.column.toFixed(2).padStart(5)}
isActive ${String(isSliding)}`}
      </pre>
    </div>
  )
}

export { Slide }
