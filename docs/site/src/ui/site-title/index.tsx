import { cn } from "@mtnt/ui"
import type { FC } from "react"
import { Link } from "react-router"

import css from "./index.module.css"

/** The kit's name in Cell Lines' half blocks, 2 rows high */
const NAME_GLYPHS = [
  "▄▄▄▄ ▄█▄ ▄▄ ▄█▄    ▄ ▄ ▀",
  "█ █ █ █▄ █ █ █▄ ▀▀ █▄█ █",
].join("\n")

/** The name for screen readers, while the glyphs show it to the eye */
const NAME_TEXT = "mtnt/ui"

type SiteTitleProps = {
  /** What the kit is, one line, under the name */
  description?: string
  /** Classes on the name, eg. to hide it on a wide page */
  className?: string
}

/**
 * The kit's name in block glyphs, linked home, then its description. In a
 * narrow container the glyphs give way to the name in bold.
 *
 * @example
 * <TitleBlock title={<SiteTitle description="A UI kit" />}>
 *   <TitleBlockRow label="Version">1.0.0</TitleBlockRow>
 * </TitleBlock>
 */
const SiteTitle: FC<SiteTitleProps> = ({ description, className }) => (
  <>
    <h1 className={cn(css["name"], className)}>
      <Link to="/">
        <span className={css["glyphs"]} aria-hidden="true">
          {NAME_GLYPHS}
        </span>
        <span className={css["text"]}>{NAME_TEXT}</span>
      </Link>
    </h1>
    {description === undefined ? undefined : (
      <p className="text-secondary">{description}</p>
    )}
  </>
)

export { SiteTitle }
