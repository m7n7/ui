import { Input as BaseInput } from "@base-ui/react/input"
import { useRef, useState } from "react"
import type { FC } from "react"

import { SEARCH_INPUT_LABELS } from "./labels.js"
import type { SearchInputLabels } from "./labels.js"
import css from "./search-input.module.css"
import { useMergedRef } from "../../hooks/merged-ref/merged-ref.js"
import { blurOnEscape } from "../../utils/blur-on-escape.js"
import { cn } from "../../utils/cn.js"
import { SearchIcon, XIcon } from "../icon/index.js"
import type { TextInputProps } from "../text-input/text-input.js"

/**
 * The props of `TextInput`, but `type`: SearchInput sets it
 */
type SearchInputProps = Omit<TextInputProps, "type"> & {
  /**
   * The strings SearchInput renders. Useful for i18n and screen readers. A key
   * left out uses its English default, from `SEARCH_INPUT_LABELS`
   */
  labels?: Partial<SearchInputLabels>
}

/**
 * Empty the input as the user would, so `onChange` fires with an empty value.
 * The native setter goes around React's copy of the value, so React sees the
 * `input` event as a change, in a controlled field too
 */
const clearInput = (input: HTMLInputElement): void => {
  Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value"
  )?.set?.call(input, "")
  input.dispatchEvent(new Event("input", { bubbles: true }))
}

/**
 * `TextInput` for a search, with a magnifier at its start and a button at its
 * end that empties it. The button shows only while the field has text, and
 * stays out of the tab order: Esc empties the field from the keyboard. Esc on
 * an empty field leaves it. Name it with a `Field`, a `Label`, or
 * `aria-label`.
 *
 * @example
 * <SearchInput aria-label="Search pages" placeholder="Search" />
 */
const SearchInput: FC<SearchInputProps> = ({
  className,
  size = "md",
  isInvalid = false,
  labels,
  ref,
  onChange,
  onKeyDown,
  ...props
}) => {
  const { clear } = { ...SEARCH_INPUT_LABELS, ...labels }
  const inputRef = useRef<HTMLInputElement>(null)
  const mergedRef = useMergedRef(inputRef, ref)
  // A `value` key, even `undefined`, holds the text in the parent
  const isControlled = "value" in props
  const [hasOwnText, setHasOwnText] = useState(
    String(props.defaultValue ?? "") !== ""
  )
  const hasText = isControlled ? String(props.value ?? "") !== "" : hasOwnText
  const canClear = hasText && props.disabled !== true && props.readOnly !== true

  return (
    <div className={cn(css["base"], css[`size-${size}`], className)}>
      <span className={css["icon"]}>
        <SearchIcon />
      </span>
      <BaseInput
        ref={mergedRef}
        className={css["input"]}
        type="search"
        {...(isInvalid ? { "aria-invalid": true } : {})}
        onChange={event => {
          onChange?.(event)
          setHasOwnText(event.currentTarget.value !== "")
        }}
        onKeyDown={event => {
          onKeyDown?.(event)

          const input = event.currentTarget

          if (
            event.key === "Escape" &&
            !event.defaultPrevented &&
            input.value !== "" &&
            !input.readOnly
          ) {
            event.preventDefault()
            clearInput(input)

            return
          }

          blurOnEscape(event)
        }}
        {...props}
      />
      {canClear && (
        <button
          className={css["clear"]}
          type="button"
          tabIndex={-1}
          aria-label={clear}
          // The focus stays in the input
          onMouseDown={event => {
            event.preventDefault()
          }}
          onClick={() => {
            if (inputRef.current !== null) {
              clearInput(inputRef.current)
              inputRef.current.focus()
            }
          }}>
          <XIcon />
        </button>
      )}
    </div>
  )
}

SearchInput.displayName = "ASD14SearchInput"

export { SearchInput }
export type { SearchInputProps }
