import { useEffect, useRef } from "react"
import type { FC } from "react"

import css from "./iso-keys-panel.module.css"
import { Box } from "../../../../components/box/box.js"
import { DescriptionList } from "../../../../components/description-list/description-list.js"
import type { DescriptionListItem } from "../../../../components/description-list/description-list.js"
import { cn } from "../../../../utils/cn.js"
import { formatKey } from "../../../../utils/keys.js"
import { KeyboardLayer } from "../../../keyboard/layer/layer.js"
import { ISO_GESTURES, ISO_KEYS } from "../../keys.js"
import type { IsoWorkspaceLabels } from "../../labels.js"

/**
 * Turn the scene's keys and gestures into the items of the keys panel.
 *
 * @example
 * toKeysItems(ISO_WORKSPACE_LABELS)[0]
 * // => { term: <kbd>e</kbd>, details: "Edit mode: click a cell to add a block" }
 */
const toKeysItems = (labels: IsoWorkspaceLabels): DescriptionListItem[] => [
  ...Object.values(ISO_KEYS).map(key => ({
    term: <kbd>{formatKey(key.binding)}</kbd>,
    details: labels[key.label],
  })),
  ...ISO_GESTURES.map(({ gesture, label }) => ({
    term: labels[gesture],
    details: labels[label],
  })),
]

type IsoKeysPanelProps = {
  labels: IsoWorkspaceLabels
  onClose: () => void
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
}

/**
 * The panel of the scene's keys and gestures, as a man page lists them, in a
 * `keys` layer. It takes the focus when it opens, so `Esc` or `?` closes it
 * before the keys reach the scene, and gives the focus back when it closes.
 * Its list scrolls when the parent gives it less height than it needs.
 *
 * @example
 * <IsoKeysPanel labels={ISO_WORKSPACE_LABELS} onClose={closeKeys} />
 */
const IsoKeysPanel: FC<IsoKeysPanelProps> = ({
  labels,
  onClose,
  className,
}) => {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const previous = document.activeElement

    ref.current?.focus()

    return () => {
      if (previous instanceof HTMLElement) {
        previous.focus()
      }
    }
  }, [])

  return (
    <KeyboardLayer
      name="keys"
      shortcuts={{
        "Escape,?": { label: labels.close, run: onClose },
      }}
      // The Box casts a shadow, and the `shadow` utility positions it, so the
      // layer's element is the one a parent places
      render={
        <div ref={ref} className={cn(css["base"], className)} tabIndex={-1} />
      }>
      <Box
        title={labels.help}
        titleVariant="legend"
        hasShadow={true}
        isScrollable={true}>
        <DescriptionList items={toKeysItems(labels)} layout="indented" />
      </Box>
    </KeyboardLayer>
  )
}

IsoKeysPanel.displayName = "ASD14IsoKeysPanel"

export { IsoKeysPanel }
export type { IsoKeysPanelProps }
