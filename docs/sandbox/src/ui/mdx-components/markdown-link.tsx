import type { ComponentPropsWithoutRef, FC } from "react"
import { Link } from "react-router"

/** A URL with its own origin, eg. `https://base-ui.com` */
const ABSOLUTE_URL = /^https?:\/\//

/**
 * Render a Markdown link to a path of the sandbox, eg. `[Grid](/grid)`, as
 * the router's Link, so the page opens without a reload. A link to a URL, eg.
 * `[Base UI](https://base-ui.com)`, opens in a new tab, and the kit's global
 * styles mark it. Any other link, eg. to `#tables`, stays an `a`.
 *
 * @example
 * [Grid](/grid)
 */
const MarkdownLink: FC<ComponentPropsWithoutRef<"a">> = ({
  href = "",
  children,
  ...props
}) => {
  if (href.startsWith("/")) {
    return (
      <Link to={href} {...props}>
        {children}
      </Link>
    )
  }

  return ABSOLUTE_URL.test(href) ? (
    <a href={href} target="_blank" rel="noreferrer" {...props}>
      {children}
    </a>
  ) : (
    <a href={href} {...props}>
      {children}
    </a>
  )
}

export { MarkdownLink }
