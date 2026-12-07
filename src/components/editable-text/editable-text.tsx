import { useCallback, useReducer, useRef } from "react"
import type { ChangeEvent, FC, FocusEvent, KeyboardEvent } from "react"
import { flushSync } from "react-dom"

import css from "./editable-text.module.css"
import { EDITABLE_TEXT_LABELS } from "./labels.js"
import type { EditableTextLabels } from "./labels.js"
import { isConflict, reduceEdit } from "./reduce-edit.js"
import { cn } from "../../utils/cn.js"
import { Button } from "../button/button.js"
import { Callout } from "../callout/callout.js"
import { Diff } from "../diff/diff.js"
import { PencilIcon } from "../icon/index.js"
import { TextInput } from "../text-input/text-input.js"
import type { TextInputSize } from "../text-input/text-input.js"

/**
 * When a conflict shows the diff of the new value against the draft:
 *
 * - `on-demand`: after the user presses "Show diff"
 * - `always`: as soon as the conflict starts
 * - `never`: the conflict shows the new value as it is
 */
type EditableTextDiff = "on-demand" | "always" | "never"

type EditableTextProps = {
  /** The text the app holds */
  value: string
  /** Called with the draft when the user saves it, on Enter or on leaving the field */
  onChange: (value: string) => void
  /** Names the field and its pencil button, eg. "Name" */
  label: string
  /**
   * Sets the height of the field, as TextInput's sizes
   *
   * @default "md"
   */
  size?: TextInputSize
  /**
   * When a conflict shows the diff
   *
   * @default "on-demand"
   */
  diff?: EditableTextDiff
  /** Replaces the strings it renders, eg. to translate them */
  labels?: Partial<EditableTextLabels>
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
}

/**
 * Text with a pencil button that turns it into a field. Enter or leaving the
 * field saves the draft through `onChange`, and Esc drops it.
 *
 * When the app changes `value` during an edit, the field keeps the draft and
 * a warning shows the new value, with "Keep mine" and "Take theirs". The user
 * saves only after choosing, so no change overwrites another unseen.
 *
 * @example
 * import { EditableText } from "@asd14/ui"
 *
 * <EditableText label="Name" value={name} onChange={setName} />
 */
const EditableText: FC<EditableTextProps> = ({
  value,
  onChange,
  label,
  size = "md",
  diff = "on-demand",
  labels,
  className,
}) => {
  const strings = { ...EDITABLE_TEXT_LABELS, ...labels }
  const [edit, dispatch] = useReducer(reduceEdit, undefined)
  const inputRef = useRef<HTMLInputElement | null>(null)
  const buttonRef = useRef<HTMLButtonElement | null>(null)
  const hasConflict = isConflict(edit, value)

  // The field mounts when the user opens it, so it takes the focus then
  const attachInput = useCallback((node: HTMLInputElement | null) => {
    inputRef.current = node
    node?.focus()
  }, [])

  const handleOpen = useCallback(() => {
    dispatch({ type: "open", value })
  }, [value])

  const handleType = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      dispatch({ type: "type", text: event.currentTarget.value, value })
    },
    [value]
  )

  const save = useCallback(() => {
    if (edit?.draft !== undefined && edit.draft !== value) {
      onChange(edit.draft)
    }
  }, [edit, onChange, value])

  const handleBlur = useCallback(
    (event: FocusEvent<HTMLInputElement>) => {
      // A conflict waits for the user's choice, eg. a press on "Keep mine",
      // which takes the focus from the field. A field that Enter or Esc
      // removed has saved already, or must not save
      if (hasConflict || !event.currentTarget.isConnected) {
        return
      }

      save()
      dispatch({ type: "close" })
    },
    [hasConflict, save]
  )

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLInputElement>) => {
      if (event.key === "Enter" && !hasConflict) {
        // Taken here, or the key would press the pencil that takes the focus
        // next, and open the field again
        event.preventDefault()
        save()
        // The pencil mounts with the close, then takes the focus back
        flushSync(() => {
          dispatch({ type: "close" })
        })
        buttonRef.current?.focus()
      }

      if (event.key === "Escape") {
        // Taken here, so TextInput does not blur the field and save it
        event.preventDefault()
        flushSync(() => {
          dispatch({ type: "close" })
        })
        buttonRef.current?.focus()
      }
    },
    [hasConflict, save]
  )

  const handleKeepMine = useCallback(() => {
    dispatch({ type: "keepMine", value })
    inputRef.current?.focus()
  }, [value])

  const handleTakeTheirs = useCallback(() => {
    dispatch({ type: "takeTheirs", value })
    inputRef.current?.focus()
  }, [value])

  const handleToggleDiff = useCallback(() => {
    dispatch({ type: "toggleDiff" })
  }, [])

  const isDiffVisible =
    diff === "always" || (diff === "on-demand" && edit?.isDiffShown === true)

  return (
    <div className={cn(css["base"], className)}>
      {edit === undefined ? (
        <span className={cn(css["view"], css[`size-${size}`])}>
          <span className={css["value"]}>{value}</span>
          <Button
            ref={buttonRef}
            variant="ghost"
            // An icon button is 2 rows high, so a 1-row value takes the inline one
            size={size === "sm" ? "inline" : "icon"}
            aria-label={`${strings.edit} ${label}`}
            onClick={handleOpen}>
            <PencilIcon />
          </Button>
        </span>
      ) : (
        <TextInput
          ref={attachInput}
          aria-label={label}
          size={size}
          value={edit.draft ?? value}
          onChange={handleType}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
        />
      )}
      {/* Present before the warning, so a screen reader announces it. Empty, it
          takes no row */}
      <div aria-live="polite">
        {hasConflict && (
          <Callout className="mt-1" variant="warning" title={strings.conflict}>
            {isDiffVisible ? (
              <p>
                <Diff before={value} after={edit.draft} />
              </p>
            ) : (
              <p>
                {strings.theirs}: {value}
              </p>
            )}
            <div className={css["actions"]}>
              <Button size="sm" onClick={handleKeepMine}>
                {strings.keepMine}
              </Button>
              <Button size="sm" variant="secondary" onClick={handleTakeTheirs}>
                {strings.takeTheirs}
              </Button>
              {diff === "on-demand" && (
                <Button size="sm" variant="ghost" onClick={handleToggleDiff}>
                  {edit.isDiffShown === true
                    ? strings.hideDiff
                    : strings.showDiff}
                </Button>
              )}
            </div>
          </Callout>
        )}
      </div>
    </div>
  )
}

EditableText.displayName = "ASD14EditableText"

export { EditableText }
export type { EditableTextDiff, EditableTextProps }
