import { Link } from "@asd14/ui"
import type { ComponentPropsWithoutRef, FC } from "react"
import { Link as RouterLink } from "react-router"

/**
 * Render a Markdown link as the kit's Link. A link to a path of the docs site,
 * eg. `[Grid](/grid)`, goes through the router's Link, so the page opens
 * without a reload. Link opens a link to a URL, eg.
 * `[Base UI](https://base-ui.com)`, in a new tab.
 *
 * @example
 * [Grid](/grid)
 */
const MarkdownLink: FC<ComponentPropsWithoutRef<"a">> = ({
  href = "",
  children,
  ...props
}) =>
  href.startsWith("/") ? (
    <Link render={<RouterLink to={href} />} {...props}>
      {children}
    </Link>
  ) : (
    <Link href={href} {...props}>
      {children}
    </Link>
  )

export { MarkdownLink }
