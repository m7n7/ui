import { PreviewCard } from "@base-ui/react/preview-card"
import { Fragment, useState } from "react"
import type { FC, ReactElement, ReactNode, SyntheticEvent } from "react"

import css from "./schema-card.module.css"
import { Box } from "../../../../components/box/box.js"
import { Tabs } from "../../../../components/tabs/tabs.js"
import { usePopupPosition } from "../../../../hooks/popup-position.js"
import { usePortalContainer } from "../../../../hooks/portal/portal.js"
import { parseCode, toTokenSpans } from "../../../../utils/syntax.js"
import type { CodeLanguage } from "../../../../utils/syntax.js"
import type { PortSide } from "../../types.js"
import { formatJSONPreview } from "../../utils/format-json.js"
import { formatSchemaType } from "../../utils/format-schema-type.js"
import type { JSONSchema } from "../../utils/schema.js"

type SchemaCardProps = {
  /** The input or the output */
  children: ReactElement
  /** The side of the node its port is on. The card opens on the same side */
  side: PortSide
  /** Its name */
  title: string
  schema: JSONSchema
  /** What the last run gave an output, if any */
  lastValue: unknown
  /** Whether it takes several nodes */
  hasMany: boolean
  /** Why its edge no longer fits */
  problem: string | undefined
  /** Whether the card stays away, eg. while the user draws an edge */
  isDisabled: boolean
}

type SchemaCardTab = "type" | "value"

const VALUE_LIMITS = { maxItems: 3, maxKeys: 12 }

/**
 * Mounts only while the card shows, so the other ports do not listen to a resize. The
 * card opens beside the node, because under a port it covers the next one
 */
const CardPositioner: FC<{
  container: HTMLElement | null | undefined
  side: PortSide
  children: ReactNode
}> = ({ container, side, children }) => (
  <PreviewCard.Positioner side={side} {...usePopupPosition(container)}>
    {children}
  </PreviewCard.Positioner>
)

const Code: FC<{ text: string; language: CodeLanguage }> = ({
  text,
  language,
}) => (
  <pre className={css["code"]}>
    {parseCode(text, language).map(({ index, tokens }) => (
      <Fragment key={index}>
        {index === 0 ? "" : "\n"}
        {toTokenSpans(tokens)}
      </Fragment>
    ))}
  </pre>
)

const stopPropagation = (event: SyntheticEvent) => {
  event.stopPropagation()
}

/**
 * The TypeScript type of an input or an output, in a card beside it on hover and on
 * focus. After a run, a second tab of an output shows the start of its last value.
 */
const SchemaCard: FC<SchemaCardProps> = ({
  children,
  side,
  title,
  schema,
  lastValue,
  hasMany,
  problem,
  isDisabled,
}) => {
  const { container } = usePortalContainer()
  const [isOpen, setIsOpen] = useState(false)
  const [tab, setTab] = useState<SchemaCardTab>("type")

  // Else the card comes back once the user is done, with the pointer elsewhere
  if (isDisabled && isOpen) setIsOpen(false)

  const type = <Code text={formatSchemaType(schema)} language="ts" />

  return (
    <PreviewCard.Root open={isOpen} onOpenChange={setIsOpen}>
      <PreviewCard.Trigger render={children} delay={300} closeDelay={150} />
      <PreviewCard.Portal container={container}>
        <CardPositioner container={container} side={side}>
          <PreviewCard.Popup
            className={css["popup"]}
            // React bubbles the events of the card to the node, which a click or the
            // focus selects, and a double click edits
            onFocus={stopPropagation}
            onClick={stopPropagation}
            onDoubleClick={stopPropagation}
            onPointerDown={stopPropagation}
            onKeyDown={stopPropagation}>
            <Box
              title={title}
              classNames={{ body: css["body"] }}
              hasShadow={true}
              isScrollable={true}>
              {problem === undefined ? undefined : (
                <p className={css["problem"]}>{problem}</p>
              )}
              {hasMany ? (
                <p className={css["count"]}>From each of several nodes:</p>
              ) : undefined}
              {lastValue === undefined ? (
                type
              ) : (
                <Tabs
                  aria-label={`About ${title}`}
                  isInBox={true}
                  tabs={[
                    { value: "type", label: "Type", content: type },
                    {
                      value: "value",
                      label: "Last value",
                      content: (
                        <Code
                          text={formatJSONPreview(lastValue, VALUE_LIMITS)}
                          language="json"
                        />
                      ),
                    },
                  ]}
                  value={tab}
                  onChange={setTab}
                />
              )}
            </Box>
          </PreviewCard.Popup>
        </CardPositioner>
      </PreviewCard.Portal>
    </PreviewCard.Root>
  )
}

SchemaCard.displayName = "MTNTFlowSchemaCard"

export { SchemaCard }
