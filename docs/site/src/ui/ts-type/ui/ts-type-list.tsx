import { split } from "@asd14/m/string"
import { Box, Button, Code, DescriptionList, Link, Popover } from "@mtnt/ui"
import { useLocationHash } from "@mtnt/ui/hooks"
import { JSDocProse } from "@self/ui/jsdoc/index.ts"
import {
  findCommentDescription,
  findCommentSummary,
} from "@self/utils/jsdoc-parse.ts"
import type { ProseBlock } from "@self/utils/jsdoc-parse.ts"
import { useState } from "react"
import type { FC, ReactNode } from "react"
import css from "./ts-type-list.module.css"
import { followMemberLink } from "../utils/follow-member-link.ts"
import type { MemberNode, PopoverNode, TreeNode } from "../utils/member-tree.ts"
import { getTypeTree } from "../utils/type-tree.ts"

type TSTypeListProps = {
  /** The text of a source file, from a `?raw` import */
  source: string
  /** The name of an object or a tuple type in it, eg. `UseWheelGestureProps` */
  name: string
  /**
   * How many levels of named types it lists under their members, eg. 2 for
   * `camera: IsoCameraView`, then its `camera: IsoCamera`
   *
   * @default 1
   */
  depth?: number
}

/** A member's JSDoc: its summary, then its paragraphs and lists */
const toProseBlocks = (comment: string[]): ProseBlock[] => {
  const summary = findCommentSummary(comment)

  return [
    ...(summary === "" ? [] : [{ type: "paragraph" as const, text: summary }]),
    ...findCommentDescription(comment),
  ]
}

/**
 * A line a link points to, by its id. It is the target while the URL's hash
 * names it, and `.member` frames the member whose line it is
 */
const TargetLine: FC<{ id: string; children: ReactNode }> = ({
  id,
  children,
}) => {
  const hash = useLocationHash()

  return (
    // eslint-disable-next-line react/forbid-dom-props -- the id is what a link to the line points to
    <span id={id} data-is-target={hash === `#${id}` || undefined}>
      {children}
    </span>
  )
}

/**
 * A type a member's line names, eg. `SpinnerSize`, as a button that opens its
 * type and its JSDoc in a popover
 */
const TypePopover: FC<{ popover: PopoverNode }> = ({
  popover: { name, type, comment },
}) => {
  const blocks = toProseBlocks(comment)
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Popover
      aria-label={name}
      className={css["popover"]}
      shouldOpenOnHover={true}
      isOpen={isOpen}
      onChange={setIsOpen}
      trigger={
        <Button variant="link" size="inline">
          {name}
        </Button>
      }>
      <Box title={name} titleVariant="legend" hasShadow={true}>
        <p>
          <Code>{type}</Code>
        </p>
        {blocks.length === 0 ? undefined : <JSDocProse blocks={blocks} />}
      </Box>
    </Popover>
  )
}

/**
 * A member's line of code, with a link on each name of a type that nests above
 * it, eg. `DragDelta` in `onEnd?: (delta: DragDelta) => void`, and a popover
 * on each name of a union or a function, eg. `SpinnerSize`
 */
const MemberCode: FC<{
  text: string
  links: MemberNode["links"]
  popovers: PopoverNode[]
}> = ({ text, links, popovers }) => {
  const ids = new Map(links.map(link => [link.name, link.id]))
  const popoversByName = new Map(
    popovers.map(popover => [popover.name, popover])
  )
  const names = [...ids.keys(), ...popoversByName.keys()]

  if (names.length === 0) return <Code>{text}</Code>

  // The odd parts are the names the separator captures
  const parts = split(new RegExp(`\\b(${names.join("|")})\\b`), text)

  return (
    <>
      {parts.map((part, index) => {
        const popover = popoversByName.get(part)

        return index % 2 === 0 ? (
          part === "" ? undefined : (
            <Code key={index}>{part}</Code>
          )
        ) : popover === undefined ? (
          <code key={index}>
            <Link href={`#${ids.get(part) ?? ""}`} onClick={followMemberLink}>
              {part}
            </Link>
          </code>
        ) : (
          <code key={index}>
            <TypePopover popover={popover} />
          </code>
        )
      })}
    </>
  )
}

/** Each member's line and prose, and the members of the types it nests */
const MemberList: FC<{ nodes: TreeNode[]; isNested: boolean }> = ({
  nodes,
  isNested,
}) => (
  <DescriptionList
    className={css["list"]}
    // A row between two members of the top list, none in a nested one
    classNames={{
      item: isNested ? css["member"] : `${css["member"]} ${css["spaced"]}`,
    }}
    layout="indented"
    items={nodes.flatMap(node => {
      // A union: each branch's members under `// one of`, then `// or`
      if (node.kind === "union") {
        return node.branches.map((branch, index) => ({
          term: <Code>{index === 0 ? "// one of" : "// or"}</Code>,
          details: [
            <MemberList key="members" nodes={branch} isNested={true} />,
          ],
        }))
      }

      const { id, member, links, popovers, members, parameters } = node
      const blocks = toProseBlocks(member.comment)

      return [
        {
          term: (
            <TargetLine id={id}>
              <MemberCode
                text={`${member.name}${member.isOptional ? "?" : ""}: ${member.type}${
                  member.defaultValue === undefined
                    ? ""
                    : ` = ${member.defaultValue}`
                }`}
                links={links}
                popovers={popovers}
              />
            </TargetLine>
          ),
          details: [
            ...(blocks.length === 0
              ? []
              : [<JSDocProse key="prose" blocks={blocks} />]),
            ...(members.length === 0
              ? []
              : [<MemberList key="members" nodes={members} isNested={true} />]),
            ...(parameters.length === 0
              ? []
              : [
                  <DescriptionList
                    key="parameters"
                    className={css["list"]}
                    classNames={{ item: css["member"] }}
                    layout="indented"
                    items={parameters.map(parameter => ({
                      term: (
                        <TargetLine id={parameter.id}>
                          <Code>{`${parameter.name}: ${parameter.type}`}</Code>
                        </TargetLine>
                      ),
                      details: (
                        <MemberList nodes={parameter.members} isNested={true} />
                      ),
                    }))}
                  />,
                ]),
          ],
        },
      ]
    })}
  />
)

/**
 * The members of an object or a tuple type, as a man page lists its options:
 * each member's name, type and `@default` on one line, as TypeScript writes a
 * parameter, eg. `endDelay?: number = 150`, then under it the prose of its
 * JSDoc: its summary, then its paragraphs and lists. Each line has the id
 * `<type>-<member>`, eg. `UseWheelGestureProps-endDelay`, which TSTypeLinks
 * links to. A member typed by one name of an object type the kit declares, eg.
 * `size: ElementSize`, lists that type's members under it, `depth` levels
 * deep, and so does each parameter of its function, eg. `delta: DragDelta`.
 * A union of literals or a function the kit names, eg. `SpinnerSize`, opens in
 * a popover from its name, with its type and its JSDoc.
 * A type nests at its first use, and each later use links to it. A named side
 * of an `&` lists its members as the type's own.
 *
 * @throws {TypeError} When the source declares no type of that name
 *
 * @example
 * import wheelSource from "../wheel-gesture.ts?raw"
 *
 * <TSTypeList source={wheelSource} name="UseWheelGestureProps" />
 *
 * @see {@link TSType} for the type as the source writes it
 * @see {@link TSTypeLinks} for the links to some of its members
 */
const TSTypeList: FC<TSTypeListProps> = ({ source, name, depth = 1 }) => (
  <MemberList nodes={getTypeTree(source, name, { depth })} isNested={false} />
)

export { TSTypeList }
export type { TSTypeListProps }
