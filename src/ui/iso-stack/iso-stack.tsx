import { Fragment, useId, useMemo, useState } from "react"
import type { FC, KeyboardEvent, MouseEvent } from "react"

import { findIsoChain } from "./chain.js"
import css from "./iso-stack.module.css"
import { computeIsoLayout, FONT_SIZE } from "./layout.js"
import type { IsoLayoutLink, IsoLayoutPane } from "./layout.js"
import type { ScreenPoint } from "./project.js"
import type { IsoCell, IsoLevel, IsoLink, IsoPane } from "./types.js"
import { cn } from "../../utils/cn.js"

type IsoSelectTarget = {
  /** The pane that was selected, or the pane of the selected cell */
  paneId: string
  /** The selected cell. Missing when the pane was selected */
  cellId?: string
}

type IsoStackProps = {
  "className"?: string
  /** Name of the figure, for screen readers */
  "aria-label": string
  /** The levels from top to bottom. Each shows its panes as slabs with a grid of cells */
  "levels": IsoLevel[]
  /**
   * The arrows between panes and cells. A link that names an unknown pane or
   * cell is skipped
   *
   * @default []
   */
  "links"?: IsoLink[]
  /** IsoStack calls it when the user clicks, or presses Enter or Space on, a pane or a cell */
  "onSelect"?: (target: IsoSelectTarget) => void
}

const EMPTY_LINKS: IsoLink[] = []

const toPointList = (points: ScreenPoint[]) =>
  points.map(point => `${point.left},${point.top}`).join(" ")

/**
 * Stack of isometric slabs, with a grid of cells on the top face of each, and
 * arrows between the slabs and between their cells. One SVG draws the figure,
 * so the arrows stay exact at any width.
 *
 * Hover or focus a pane or a cell to draw in the accent color the links of its
 * chain, and the panes and cells at their ends. The `start` and `end` of a level
 * show beside its slab at 48 columns or more, and under the figure below that.
 *
 * @example
 * <IsoStack
 *   aria-label="Two levels"
 *   levels={[
 *     { id: "a", panes: [{ id: "a1", label: "Top", columns: 3, rows: 3 }] },
 *     { id: "b", panes: [{ id: "b1", label: "Bottom", columns: 3, rows: 3 }] },
 *   ]}
 *   links={[{ from: "a1", to: "b1", label: "generate" }]}
 * />
 */
const IsoStack: FC<IsoStackProps> = ({
  className,
  "aria-label": ariaLabel,
  levels,
  links = EMPTY_LINKS,
  onSelect,
}) => {
  const markerId = useId()
  const [activeTarget, setActiveTarget] = useState<string>()
  const layout = useMemo(() => computeIsoLayout(levels, links), [levels, links])
  const linkedTargets = useMemo(
    () => new Set(links.flatMap(link => [link.from, link.to])),
    [links]
  )
  const chain = useMemo(
    () =>
      activeTarget === undefined
        ? new Set<string>()
        : findIsoChain(links, activeTarget),
    [links, activeTarget]
  )

  const isSelectable = onSelect !== undefined

  const buildHandlers = (target: string, selection: IsoSelectTarget) => ({
    onPointerOver: (event: MouseEvent) => {
      event.stopPropagation()
      setActiveTarget(target)
    },
    onFocus: () => {
      setActiveTarget(target)
    },
    onBlur: () => {
      setActiveTarget(undefined)
    },
    onClick: (event: MouseEvent) => {
      if (isSelectable) {
        event.stopPropagation()
        onSelect(selection)
      }
    },
    onKeyDown: (event: KeyboardEvent) => {
      if (isSelectable && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault()
        event.stopPropagation()
        onSelect(selection)
      }
    },
  })

  // Bottom up: a link between two levels draws after the lower slab, before
  // the upper one. A link inside a level draws after its slabs
  const levelIndexes = levels.map((_, index) => index).reverse()

  const renderPane = (pane: IsoLayoutPane) => {
    const hasLink = linkedTargets.has(pane.id)

    return (
      <g
        key={pane.id}
        className={css["pane"]}
        data-asd14-tone={pane.tone}
        data-asd14-chain={
          chain.has(pane.id) && activeTarget !== pane.id ? "" : undefined
        }
        data-asd14-selectable={isSelectable ? "" : undefined}
        data-asd14-linked={hasLink ? "" : undefined}
        role={isSelectable ? "button" : "group"}
        tabIndex={0}
        aria-label={pane.label}
        {...buildHandlers(pane.id, { paneId: pane.id })}>
        <polygon className={css["side"]} points={toPointList(pane.left)} />
        <polygon className={css["side"]} points={toPointList(pane.right)} />
        <polygon className={css["top"]} points={toPointList(pane.top)} />
        <path className={css["lines"]} d={pane.lines} />
        {pane.cells.map(cell => {
          const isInteractive = linkedTargets.has(cell.target) || isSelectable

          return (
            <polygon
              key={cell.id}
              className={css["cell"]}
              points={toPointList(cell.points)}
              data-asd14-chain={chain.has(cell.target) ? "" : undefined}
              data-asd14-selectable={isSelectable ? "" : undefined}
              tabIndex={isInteractive ? 0 : undefined}
              role={
                isInteractive ? (isSelectable ? "button" : "group") : undefined
              }
              aria-label={cell.label ?? cell.id}
              {...buildHandlers(cell.target, {
                paneId: pane.id,
                cellId: cell.id,
              })}>
              {cell.label === undefined ? undefined : (
                <title>{cell.label}</title>
              )}
            </polygon>
          )
        })}
        <polygon
          className={css["outline"]}
          points={toPointList(pane.outline)}
        />
      </g>
    )
  }

  const renderLink = (link: IsoLayoutLink) => {
    const isInChain = activeTarget !== undefined && chain.has(link.from)
    const marker = isInChain ? "accent" : "base"

    return (
      <g
        key={link.key}
        className={css["link-group"]}
        data-asd14-chain={isInChain ? "" : undefined}>
        <line
          className={css["link"]}
          data-asd14-variant={link.variant}
          x1={link.start.left}
          y1={link.start.top}
          x2={link.end.left}
          y2={link.end.top}
          markerEnd={`url(#${markerId}-${marker})`}
        />
        {link.label === undefined ? undefined : (
          <text
            className={css["link-label"]}
            x={link.label.at.left}
            y={link.label.at.top}
            textAnchor={link.label.anchor}
            fontSize={FONT_SIZE}>
            {link.label.text}
          </text>
        )}
      </g>
    )
  }

  return (
    <div className={cn(css["base"], className)}>
      <div className={css["figure"]}>
        <svg
          className={css["svg"]}
          viewBox={layout.viewBox}
          role="group"
          aria-label={ariaLabel}
          onPointerOver={() => {
            setActiveTarget(undefined)
          }}
          onPointerLeave={() => {
            setActiveTarget(undefined)
          }}>
          <defs>
            {(["base", "accent"] as const).map(kind => (
              <marker
                key={kind}
                // A marker needs an id, for `markerEnd` to point at
                // eslint-disable-next-line react/forbid-dom-props
                id={`${markerId}-${kind}`}
                className={css[`arrow-${kind}`]}
                viewBox="0 0 8 8"
                refX="8"
                refY="4"
                markerWidth="8"
                markerHeight="8"
                markerUnits="userSpaceOnUse"
                orient="auto">
                <path d="M0 0L8 4L0 8Z" />
              </marker>
            ))}
          </defs>
          {levelIndexes.map(index => (
            <Fragment key={index}>
              {layout.panes
                .filter(pane => pane.levelIndex === index)
                .map(renderPane)}
              {layout.links
                .filter(link => link.lowerLevel === index)
                .map(renderLink)}
            </Fragment>
          ))}
        </svg>
        {levels.map((level, index) => (
          <div
            key={level.id}
            className={css["level"]}
            // The top is a share of the view box's height, so the asides keep
            // their place as the SVG scales
            // eslint-disable-next-line react/forbid-dom-props
            style={
              { "--asd14-iso-top": `${layout.levelTops[index] ?? 0}%` } as never
            }>
            {level.start === undefined ? undefined : (
              <div className={css["start"]}>{level.start}</div>
            )}
            {level.end === undefined ? undefined : (
              <div className={css["end"]}>{level.end}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

IsoStack.displayName = "ASD14IsoStack"

export { IsoStack }
export type {
  IsoCell,
  IsoLevel,
  IsoLink,
  IsoPane,
  IsoSelectTarget,
  IsoStackProps,
}
