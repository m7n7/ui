import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import type { FC } from "react"

import { LINK_LABELS } from "./labels.js"
import type { LinkLabels } from "./labels.js"
import css from "./link.module.css"
import { cn } from "../../utils/cn.js"
import type { ButtonSize } from "../button/button.js"
import { LinkExternalIcon } from "../icon/link-external-icon.js"
import type { Tone } from "../types.js"

/**
 * The look of a link:
 *
 * - `text`: underlined text in the tone color, as a bare `a`
 * - `solid`, `secondary`, `input` and `ghost`: Button's looks
 */
type LinkVariant = "text" | "solid" | "secondary" | "input" | "ghost"

/** An `http://` or `https://` URL, eg. `https://base-ui.com` */
const ABSOLUTE_URL = /^https?:\/\//

type LinkProps = useRender.ComponentProps<"a"> & {
  /**
   * The role color of the link. `text` colors its text with it, and fills
   * with it on hover. `solid` fills with it. The other variants ignore it
   *
   * @default "accent"
   */
  tone?: Tone
  /**
   * The strings Link writes on its own, eg. in the language of the page.
   * Each one left out keeps its default, from `LINK_LABELS`
   */
  labels?: Partial<LinkLabels>
} & (
    | {
        /** @default "text" */
        variant?: "text"
        size?: never
      }
    | {
        variant: "solid" | "secondary" | "input"
        /** @default "default" */
        size?: Exclude<ButtonSize, "inline">
      }
    | {
        variant: "ghost"
        /** @default "default" */
        size?: ButtonSize
      }
  )

/**
 * Underlined text, or a rectangle in a button's look, which the user clicks to
 * go to a page.
 *
 * - A link to an `http://` or `https://` URL opens in a new tab
 * - `render` takes a router's link, so the app navigates without a reload
 *
 * @example
 * <Link href="https://base-ui.com">Base UI</Link>
 * // => <a href="https://base-ui.com" target="_blank" rel="noreferrer">
 * <Link variant="secondary" href="/box">Go to Box</Link>
 * <Link render={<RouterLink to="/box" />}>Box</Link>
 *
 * @see {@link Button} to run an action
 */
const Link: FC<LinkProps> = ({
  ref,
  render,
  className,
  variant = "text",
  tone = "accent",
  size = "default",
  labels,
  children,
  ...props
}) => {
  const { newTab } = { ...LINK_LABELS, ...labels }
  const isText = variant === "text"
  const target =
    props.target ??
    (render === undefined && ABSOLUTE_URL.test(props.href ?? "")
      ? "_blank"
      : undefined)
  const isNewTab = target === "_blank"
  // A variable, not a literal. TypeScript checks a literal for unknown keys,
  // and an anchor's props type has no data attributes
  const ownProps = {
    "className": cn(
      css[`variant-${variant}`],
      !isText && css[`size-${size}`],
      className
    ),
    "data-asd14-tone": tone,
    target,
    // `noreferrer` contains `noopener`: the new tab cannot reach this one
    "rel": props.rel ?? (isNewTab ? "noreferrer" : undefined),
    "children":
      isText && isNewTab ? (
        <>
          {children}
          <LinkExternalIcon aria-label={newTab} />
        </>
      ) : (
        children
      ),
  }

  return useRender({
    defaultTagName: "a",
    render,
    ref,
    props: mergeProps<"a">(ownProps, props),
  })
}

Link.displayName = "ASD14Link"

export { Link }
export type { LinkProps, LinkVariant }
