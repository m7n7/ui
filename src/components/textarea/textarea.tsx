import type { ComponentProps, FC } from "react"

/**
 * The props of a native `textarea`
 */
type TextareaProps = ComponentProps<"textarea">

/**
 * Text input of several lines, in the look of `Input`. `rows` sets the lines,
 * and the box is one row taller: half a row above the text and half below. The
 * user cannot resize it, so it stays whole rows.
 *
 * Base UI has no textarea, so it renders the native one, in the plain
 * element's look.
 *
 * @example
 * <Label htmlFor="class-comment">Comment</Label>
 * <Textarea id="class-comment" rows={3} />
 */
const Textarea: FC<TextareaProps> = props => <textarea {...props} />

Textarea.displayName = "ASD14Textarea"

export { Textarea }
export type { TextareaProps }
