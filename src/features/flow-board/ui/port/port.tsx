import { read } from "@asd14/m/object"
import { useContext, useLayoutEffect, useRef } from "react"
import type { FC, RefObject } from "react"

import css from "./port.module.css"
import { useDragGesture } from "../../../../hooks/drag-gesture/drag-gesture.js"
import { useMergedRef } from "../../../../hooks/merged-ref/merged-ref.js"
import { toCellSize } from "../../../../utils/cell-size.js"
import { cn } from "../../../../utils/cn.js"
import { toElementScale } from "../../../../utils/element-scale.js"
import {
  BoardRegistryContext,
  FlowNodeContext,
  PortConnectorContext,
  PortSidesContext,
  getContextValue,
} from "../../context.js"
import type { BoardPort, VariableKind, PortSide } from "../../types.js"
import { toCells } from "../../utils/cells.js"
import { formatPortKey } from "../../utils/port-key.js"
import { toPortType } from "../../utils/port-type.js"
import type { JSONSchema } from "../../utils/schema.js"
import { SchemaCard } from "../schema-card/schema-card.js"

const PARENT = { name: "Input and Output", parent: "node of a FlowBoard" }

type PortButtonProps = {
  /** Its `portSide` is the side of this button */
  port: Omit<BoardPort, "row">
  /** What the last run gave an output, if any */
  lastValue: unknown
  /** The button that is always there. The other one gives it the focus when it leaves */
  firstRef: RefObject<HTMLButtonElement | null>
  isFirst: boolean
}

/** Find the row of a port, from the top of its node */
const findRow = (button: HTMLButtonElement | null): number | undefined => {
  const node = button?.closest("[data-mtnt-flow-node]")
  if (button === null || node == null) return undefined

  const { top } = button.getBoundingClientRect()

  return toCells(
    {
      x: 0,
      y: (top - node.getBoundingClientRect().top) / toElementScale(node),
    },
    toCellSize(node)
  ).y
}

/** The port on one line of the node's frame, and its name. */
const PortButton: FC<PortButtonProps> = ({
  port,
  lastValue,
  firstRef,
  isFirst,
}) => {
  const { nodeId, kind, name, schema, hasMany, hasLabel, portSide } = port
  const connector = getContextValue(useContext(PortConnectorContext), PARENT)
  const { canConnect, picked } = connector
  const buttonRef = useRef<HTMLButtonElement>(null)

  const withPort = (run: (port: BoardPort) => void) => () => {
    const row = findRow(buttonRef.current)
    if (row !== undefined) run({ ...port, row })
  }

  const [, dragRef] = useDragGesture({
    shouldHandle: () => canConnect,
    onStart: withPort(connector.startDrag),
    onMove: (_delta, event) => {
      connector.track({ x: event.clientX, y: event.clientY })
    },
    onEnd: (_delta, event) => {
      withPort(port => {
        connector.endDrag(port, { x: event.clientX, y: event.clientY })
      })()
    },
  })
  const ref = useMergedRef<HTMLButtonElement>(
    buttonRef,
    dragRef,
    isFirst ? firstRef : undefined
  )

  // The second button leaves with its last edge, eg. after a click on it
  useLayoutEffect(() => {
    const { current: button } = buttonRef
    const { current: first } = firstRef

    return () => {
      if (!isFirst && button === document.activeElement) first?.focus()
    }
  }, [firstRef, isFirst])

  const isPicked =
    picked?.nodeId === nodeId && picked.kind === kind && picked.name === name
  const isFree =
    picked !== undefined &&
    !isPicked &&
    connector.findRefusal({ ...port, row: 0 }) === undefined

  const problem = connector.findProblem({ nodeId, kind, name })
  const label = `${name}, ${kind === "outputs" ? "output" : "input"} of ${nodeId}`

  return (
    <SchemaCard
      side={portSide}
      title={name}
      schema={schema}
      lastValue={lastValue}
      hasMany={hasMany}
      problem={problem}
      isDisabled={picked !== undefined}>
      <button
        ref={ref}
        type="button"
        className={cn(
          css["base"],
          css[portSide],
          !hasLabel && css["is-bare"],
          !canConnect && css["is-movable"],
          problem !== undefined && css["is-broken"],
          isPicked && css["is-picked"],
          isFree && css["is-free"],
          picked !== undefined && !isPicked && !isFree && css["is-refused"]
        )}
        // A port without its name can have a button on each side
        aria-label={hasLabel ? label : `${label}, on the ${portSide}`}
        aria-pressed={canConnect ? isPicked : undefined}
        aria-keyshortcuts="F2"
        data-mtnt-flow-port={formatPortKey({ nodeId, kind, name })}
        onClick={event => {
          // The click and the focus would select the node, in place of the edge that
          // the click moves
          if (!canConnect) event.stopPropagation()
          withPort(canConnect ? connector.pick : connector.moveEdges)()
        }}
        onDoubleClick={canConnect ? withPort(connector.editSchema) : undefined}
        onKeyDown={event => {
          if (event.key === "F2") withPort(connector.editSchema)()
        }}
        onFocus={event => {
          if (!canConnect) event.stopPropagation()
          withPort(connector.setOver)()
        }}
        onBlur={() => {
          connector.setOver(undefined)
        }}>
        <span
          className={cn(css["port"], css[`schema-${toPortType(schema)}`])}
          aria-hidden="true"
        />
        {hasLabel ? <span>{name}</span> : undefined}
        {hasLabel && Array.isArray(lastValue) ? (
          <span className={css["count"]}>{lastValue.length}</span>
        ) : undefined}
      </button>
    </SchemaCard>
  )
}

PortButton.displayName = "MTNTFlowPortButton"

type PortProps = {
  kind: VariableKind
  /** The name of the input or the output */
  name: string
  /** The schema of the node type. The node's `variables` replace it */
  schema: JSONSchema
  /** Whether an input takes several nodes */
  hasMany: boolean
  /**
   * The line of the node's frame its port sits on, unless an edge moves it
   *
   * @default "left" for an input, "right" for an output
   */
  portSide?: PortSide | undefined
  /**
   * Whether its name shows next to its port
   *
   * @default true
   */
  hasLabel?: boolean | undefined
}

/**
 * An input or an output of a node. It has a button on the side its edges end at, or on
 * both sides when they end at both.
 */
const Port: FC<PortProps> = ({
  kind,
  name,
  schema: defaultSchema,
  hasMany,
  portSide = kind === "inputs" ? "left" : "right",
  hasLabel = true,
}) => {
  const node = getContextValue(useContext(FlowNodeContext), PARENT)
  const registry = getContextValue(useContext(BoardRegistryContext), PARENT)
  const portSides = useContext(PortSidesContext)
  const firstRef = useRef<HTMLButtonElement>(null)
  const nodeId = node.id
  const port = {
    nodeId,
    kind,
    portSide,
    name,
    schema: read(name, node.variables?.[kind] ?? {})?.schema ?? defaultSchema,
    hasMany,
    hasLabel,
  }
  const lastValue =
    kind === "outputs" ? read(name, node.run?.outputs ?? {}) : undefined
  const [firstSide = portSide, secondSide] =
    read(formatPortKey(port), portSides) ?? []

  // After every render, because a sibling above may have moved the port. The
  // registry ignores an equal port
  useLayoutEffect(() => {
    const row = findRow(firstRef.current)
    if (row !== undefined) registry.setPort({ ...port, row })
  })
  useLayoutEffect(
    () => () => {
      registry.removePort({ nodeId, kind, name })
    },
    [registry, nodeId, kind, name]
  )

  // The first button stays when its edges change side, so it keeps the focus
  return (
    <>
      <PortButton
        port={{ ...port, portSide: firstSide }}
        lastValue={lastValue}
        firstRef={firstRef}
        isFirst={true}
      />
      {secondSide === undefined ? undefined : (
        <PortButton
          port={{ ...port, portSide: secondSide }}
          lastValue={lastValue}
          firstRef={firstRef}
          isFirst={false}
        />
      )}
    </>
  )
}

Port.displayName = "MTNTFlowPort"

export { Port }
