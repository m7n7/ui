import { MarkGithubIcon } from "@mtnt/ui"
import { PACKAGE } from "@self/utils/package.ts"
import type { FC } from "react"

import css from "./index.module.css"

/**
 * The version and the license of the kit, then a link to its source, on one
 * line.
 *
 * @example
 * <TitleBlockRow label="Version">
 *   <SiteVersion />
 * </TitleBlockRow>
 */
const SiteVersion: FC = () => (
  <>
    {PACKAGE.version} · {PACKAGE.license} ·{" "}
    <a className={css["link"]} href={PACKAGE.sourceUrl}>
      <MarkGithubIcon /> <span className={css["link-text"]}>source</span>
    </a>
  </>
)

export { SiteVersion }
