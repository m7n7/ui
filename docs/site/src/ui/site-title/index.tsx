import type { FC } from "react"
import { Link } from "react-router"

import css from "./index.module.css"

/** The kit's name in Cell Lines' half blocks, 2 rows high, 3 columns a letter */
const NAME_GLYPHS = [
  "▄▀▀▄ ▄▀█ █▀▀ ▄▄█ ▄█  █ █  ▄▀ █ █ ▀",
  "▀▄▀▀ █▀█ ▄▄█ █▄█ ▄█▄ ▀▀█ ▄▀  █▄█ █",
].join("\n")

/** The name for screen readers, while the glyphs show it to the eye */
const NAME_TEXT = "@asd14/ui"

type SiteTitleProps = {
  /** What the kit is, one line, under the name */
  description: string
}

/**
 * The left cell of every page's title block: the kit's name in block glyphs,
 * linked home, then its description. On a narrow cell the glyphs
 * give way to the name in bold.
 *
 * @example
 * <TitleBlock title={<SiteTitle description="A UI kit" />}>
 *   <TitleBlockRow label="Version">4.0.0</TitleBlockRow>
 * </TitleBlock>
 */
const SiteTitle: FC<SiteTitleProps> = ({ description }) => (
  <>
    <h1 className={css["name"]}>
      <Link to="/">
        <span className={css["glyphs"]} aria-hidden="true">
          {NAME_GLYPHS}
        </span>
        <span className={css["text"]}>{NAME_TEXT}</span>
      </Link>
    </h1>
    <p className="text-secondary">{description}</p>
  </>
)

export { SiteTitle }
