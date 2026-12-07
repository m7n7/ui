import type { CommandPaletteItem } from "@asd14/ui"
import { GROUP_LABELS, formatPageDescription } from "@self/utils/page-meta.ts"
import type { PageMeta, PageType } from "@self/utils/page-meta.ts"

/** A group of the sidebar, or a page in it */
type PageTreeNode = {
  /** The group's name, eg. "Forms", or the page's title */
  label: string
  /** The page's path, or the group's own page. `undefined` for a group without one */
  path?: string
  /** The kind of entity the page, or the group's own page, documents */
  type?: PageType
  /** A group's pages and groups. A page has none */
  children: readonly PageTreeNode[]
}

const GROUP_SEPARATOR = " :: "

/** The pages in the order of their groups, then by title */
const sortPages = (pages: readonly PageMeta[]): PageMeta[] =>
  pages.toSorted(
    (a, b) =>
      GROUP_LABELS.indexOf(a.group) - GROUP_LABELS.indexOf(b.group) ||
      a.title.localeCompare(b.title)
  )

/**
 * Add the pages under the group at `names`, and each missing group on the way.
 * `path` links the last group to its own page
 */
const addToGroup = (
  nodes: readonly PageTreeNode[],
  [name = "", ...names]: readonly string[],
  {
    pages,
    path,
    type,
  }: { pages: readonly PageTreeNode[]; path?: string; type?: PageType }
): PageTreeNode[] => {
  // A group always has children, a page never does
  const group = nodes.find(
    node => node.children.length !== 0 && node.label === name
  )
  const children = group?.children ?? []
  const isLast = names.length === 0
  const groupPath = isLast ? (path ?? group?.path) : group?.path
  const groupType = isLast ? (type ?? group?.type) : group?.type
  const nextGroup = {
    label: name,
    ...(groupPath === undefined ? {} : { path: groupPath }),
    ...(groupType === undefined ? {} : { type: groupType }),
    children: isLast
      ? [...children, ...pages]
      : addToGroup(children, names, {
          pages,
          path,
          ...(type === undefined ? {} : { type }),
        }),
  }

  return group === undefined
    ? [...nodes, nextGroup]
    : nodes.map(node => (node === group ? nextGroup : node))
}

/**
 * Arrange the pages in a tree of their groups, in the order of `GROUP_LABELS`,
 * each group's pages by title. A group `A :: B` nests B under A. A group with
 * no page has no node. A page titled as its group's last name, eg. "Keyboard"
 * in `Features :: Keyboard`, is the group's own page: the group links to it,
 * and lists the other pages under it.
 *
 * @example
 * toPageTree([{ title: "Box", path: "/box", group: "Components :: Containers", source }])
 * // => [{ label: "Components", children: [{ label: "Containers", children: [{ label: "Box", path: "/box", children: [] }] }] }]
 *
 * toPageTree([
 *   { title: "Keyboard", path: "/keyboard", group: "Features :: Keyboard", description },
 *   { title: "KeyBar", path: "/key-bar", group: "Features :: Keyboard", source },
 * ])
 * // => [{ label: "Features", children: [{ label: "Keyboard", path: "/keyboard", children: [{ label: "KeyBar", path: "/key-bar", children: [] }] }] }]
 */
const toPageTree = (pages: readonly PageMeta[]): PageTreeNode[] =>
  GROUP_LABELS.reduce<PageTreeNode[]>((tree, group) => {
    const names = group.split(GROUP_SEPARATOR)
    const groupPages = sortPages(pages.filter(page => page.group === group))
    const ownPage = groupPages.find(page => page.title === names.at(-1))

    return groupPages.length === 0
      ? tree
      : addToGroup(tree, names, {
          pages: groupPages
            .filter(page => page !== ownPage)
            .map(({ title, path, type }) => ({
              label: title,
              path,
              ...(type === undefined ? {} : { type }),
              children: [],
            })),
          ...(ownPage === undefined ? {} : { path: ownPage.path }),
          ...(ownPage?.type === undefined ? {} : { type: ownPage.type }),
        })
  }, [])

/**
 * Turn the pages into the items of the palette, in the order of their groups,
 * then by title. Each item's id is the page's path.
 *
 * @example
 * toPaletteItems([{ title: "Grid", path: "/grid", group: "Design system", description: "The kit sits on a grid of cells." }])
 * // => [{ id: "/grid", title: "Grid", description: "The kit sits on a grid of cells.", group: "Design system" }]
 */
const toPaletteItems = (pages: readonly PageMeta[]): CommandPaletteItem[] =>
  sortPages(pages).map(page => {
    const description = formatPageDescription(page)

    return {
      id: page.path,
      title: page.title,
      ...(description === "" ? {} : { description }),
      group: page.group,
    }
  })

export { toPageTree, toPaletteItems }
export type { PageTreeNode }
