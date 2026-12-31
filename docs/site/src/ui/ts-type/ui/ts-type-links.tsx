import { distinct } from "@asd14/m/array"
import { Link } from "@mtnt/ui"
import { findImportedSource } from "@self/utils/kit-sources.ts"
import { getContract } from "@self/utils/ts-parse.ts"
import { Fragment, use } from "react"
import type { FC } from "react"
import { followMemberLink } from "../utils/follow-member-link.ts"
import { IsInLinkListContext } from "../utils/is-in-link-list.ts"
import { formatMemberId } from "../utils/member-id.ts"

type TSTypeLinksProps = {
  /** The text of a source file, from a `?raw` import */
  source: string
  /** The name of an object type in it, eg. `UseWheelGestureProps` */
  name: string
  /** The members to link to, eg. the props a demo uses. The type's order wins */
  members: readonly string[]
  /**
   * The word before the links, eg. `Moves` for the actions a demo calls
   *
   * @default name
   */
  label?: string
}

/**
 * A label, the type's name by default, eg. "UseWheelGestureProps:", and a link to each of some members of a type, in
 * its TSTypeList on the same page, eg. the props a demo uses. A name the type
 * has no member of throws, so a page fails when a demo names a stale member.
 *
 * @throws {TypeError} When the type has no member of a name
 *
 * @example
 * import wheelSource from "../wheel-gesture.ts?raw"
 *
 * <TSTypeLinks source={wheelSource} name="UseWheelGestureProps" members={["onWheel", "endDelay"]} />
 *
 * @see {@link TSTypeList} for the members it links to
 * @see {@link TSTypeLinkList} for the links of several types, as a list
 */
const TSTypeLinks: FC<TSTypeLinksProps> = ({
  source,
  name,
  members,
  label = name,
}) => {
  const contract = getContract(source, name, {
    resolveImport: findImportedSource,
  })
  // A member of a union's branch counts too, eg. Button's `size`. A name in
  // two branches links once, to its first line
  const memberNames = distinct(
    [...contract.members, ...contract.unions.flat(2)].map(member => member.name)
  )
  const missing = members.find(member => !memberNames.includes(member))

  if (missing !== undefined) {
    throw new TypeError(`The type ${name} has no member ${missing}`)
  }

  const links = (
    <>
      {label}:{" "}
      {memberNames
        .filter(member => members.includes(member))
        .map((member, index) => (
          <Fragment key={member}>
            {index === 0 ? "" : ", "}
            <code>
              <Link
                href={`#${formatMemberId(name, member)}`}
                onClick={followMemberLink}>
                {member}
              </Link>
            </code>
          </Fragment>
        ))}
    </>
  )

  // An item of a TSTypeLinkList, or a paragraph alone
  return use(IsInLinkListContext) ? links : <p>{links}</p>
}

export { TSTypeLinks }
export type { TSTypeLinksProps }
