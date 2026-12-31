import { useContext, useLayoutEffect } from "react"
import type { FC } from "react"

import {
  BoardRegistryContext,
  FlowNodeContext,
  getContextValue,
} from "../../context.js"
import type { VariableKind } from "../../types.js"
import { Port } from "../port/port.js"

const PARENT = { name: "Variables", parent: "node of a FlowBoard" }

type VariablesProps = {
  /** Which ones it draws */
  kind: VariableKind
}

/**
 * The inputs or the outputs that a user adds to a node and removes from it, in the
 * drawer. It reads them from the `variables` of the node.
 *
 * Use it in place of `Input` or `Output`, eg. for the inputs of a node that
 * runs the user's code.
 *
 * @throws {Error} Outside a node of a `FlowBoard`
 *
 * @example
 * <FlowNode title="find gaps">
 *   <Variables kind="inputs" />
 *   <Variables kind="outputs" />
 * </FlowNode>
 *
 * @see {@link Input} for an input that every node of a type has
 * @see {@link Output} for an output that every node of a type has
 */
const Variables: FC<VariablesProps> = ({ kind }) => {
  const { id: nodeId, variables } = getContextValue(
    useContext(FlowNodeContext),
    PARENT
  )
  const registry = getContextValue(useContext(BoardRegistryContext), PARENT)

  useLayoutEffect(() => {
    registry.setHasVariables(nodeId, kind, true)

    return () => {
      registry.setHasVariables(nodeId, kind, false)
    }
  }, [registry, nodeId, kind])

  return Object.entries(variables?.[kind] ?? {}).map(
    ([name, { schema, hasMany = false }]) => (
      <Port
        key={name}
        kind={kind}
        name={name}
        schema={schema}
        hasMany={hasMany}
      />
    )
  )
}

Variables.displayName = "MTNTFlowVariables"

export { Variables }
export type { VariablesProps }
