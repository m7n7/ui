import type { CSSProperties } from "react"

/**
 * A `style` that may set CSS custom properties, eg. a color known only at
 * render. React's `CSSProperties` does not take a `--*` key without this.
 *
 * @example
 * const style: CssVariableStyle = { "--asd14-iso-grid-color": color }
 * <g style={style} />
 */
type CssVariableStyle = CSSProperties & Record<`--${string}`, string | number>

export type { CssVariableStyle }
