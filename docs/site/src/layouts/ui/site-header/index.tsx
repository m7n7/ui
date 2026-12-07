import { CopyButton, MarkGithubIcon } from "@asd14/ui"
import { PagesButton } from "@self/features/navigation/index.ts"
import { ViewControls } from "@self/features/settings/index.ts"
import { SiteTitle } from "@self/ui/site-title/index.tsx"
import { TitleBlock, TitleBlockRow } from "@self/ui/title-block/index.tsx"
import { PACKAGE } from "@self/utils/package.ts"
import { PAGE_METAS } from "@self/utils/pages.ts"
import { Fragment } from "react"
import type { FC } from "react"

import css from "./index.module.css"

const INSTALL_COMMAND = `npm i ${PACKAGE.name}`

const PAGE_COUNT = Object.keys(PAGE_METAS).length

type SiteHeaderProps = {
  /** The layout's placement of the header, eg. its width */
  className?: string
  /**
   * Show the command that installs the kit
   *
   * @default false
   */
  hasInstall?: boolean
  /**
   * Show the kit's peer dependencies
   *
   * @default false
   */
  hasPeers?: boolean
  /**
   * Show the revision: the version, the license and the number of pages
   *
   * @default false
   */
  hasRevision?: boolean
  /**
   * Show the version, the license and a link to the source
   *
   * @default false
   */
  hasVersion?: boolean
}

/**
 * The title block at the top of every layout: the kit's name in block glyphs,
 * then the view controls. The props show the rows between them.
 *
 * @example
 * <SiteHeader hasInstall={true} hasPeers={true} hasRevision={true} />
 */
const SiteHeader: FC<SiteHeaderProps> = ({
  className,
  hasInstall = false,
  hasPeers = false,
  hasRevision = false,
  hasVersion = false,
}) => (
  <header className={className}>
    <TitleBlock title={<SiteTitle description={PACKAGE.description} />}>
      {hasInstall && (
        <TitleBlockRow label="Install">
          <span className={css["install"]}>
            <code>{INSTALL_COMMAND}</code>
            <CopyButton text={INSTALL_COMMAND} size="inline" />
          </span>
        </TitleBlockRow>
      )}
      {hasPeers && (
        <TitleBlockRow label="Peers">
          {PACKAGE.peers.map((peer, index) => (
            <Fragment key={peer}>
              {index > 0 && " · "}
              <span className={css["peer"]}>{peer}</span>
            </Fragment>
          ))}
        </TitleBlockRow>
      )}
      {hasRevision && (
        <TitleBlockRow label="Rev">
          {PACKAGE.version} · {PACKAGE.license} · {PAGE_COUNT} pp.
        </TitleBlockRow>
      )}
      {hasVersion && (
        <TitleBlockRow label="Version">
          {PACKAGE.version} · {PACKAGE.license} ·{" "}
          <a className={css["link"]} href={PACKAGE.sourceUrl}>
            <MarkGithubIcon /> <span className={css["link-text"]}>source</span>
          </a>
        </TitleBlockRow>
      )}
      <TitleBlockRow label="View">
        <ViewControls />
        <PagesButton />
      </TitleBlockRow>
    </TitleBlock>
  </header>
)

export { SiteHeader }
export type { SiteHeaderProps }
