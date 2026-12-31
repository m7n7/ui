import { CopyButton } from "@mtnt/ui"
import { PagesButton } from "@self/features/navigation/index.ts"
import { ViewControls } from "@self/features/settings/index.ts"
import { SiteTitle } from "@self/ui/site-title/index.tsx"
import { SiteVersion } from "@self/ui/site-version/index.tsx"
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
 * The title block above a page: the kit's name in block glyphs, then the view
 * controls. Both hide while the sidebar shows its own. The props show the rows
 * between them.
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
    <TitleBlock
      title={
        <SiteTitle className={css["name"]} description={PACKAGE.description} />
      }>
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
          <SiteVersion />
        </TitleBlockRow>
      )}
      <TitleBlockRow className={css["view"]} label="View">
        <div className={css["controls"]}>
          <ViewControls />
          <PagesButton />
        </div>
      </TitleBlockRow>
    </TitleBlock>
  </header>
)

export { SiteHeader }
export type { SiteHeaderProps }
