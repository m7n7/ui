import { read } from "@asd14/m/object"
import { useState } from "react"
import type { FC } from "react"

import css from "./variable-list.module.css"
import { Button } from "../../../../components/button/button.js"
import { Checkbox } from "../../../../components/checkbox/checkbox.js"
import { Disclosure } from "../../../../components/disclosure/disclosure.js"
import { Field } from "../../../../components/field/field.js"
import { XIcon } from "../../../../components/icon/index.js"
import { TextInput } from "../../../../components/text-input/text-input.js"
import type { VariableKind } from "../../types.js"
import type { VariableDraft } from "../../utils/node-draft.js"
import { toPortType } from "../../utils/port-type.js"
import { reviewSchemaDraft } from "../../utils/schema-draft.js"
import { SchemaForm } from "../schema-form/schema-form.js"

type VariableListProps = {
  kind: VariableKind
  /** Each variable, with its edits, by its name */
  variables: Readonly<Record<string, VariableDraft>>
  /** Whether the user can add and remove variables */
  canAdd: boolean
  /** The variable that shows its fields */
  openName: string | undefined
  /** Called with a variable to open, or with nothing to close the open one */
  onOpen: (name?: string) => void
  /** Called with an edited variable, or a new one */
  onChange: (name: string, variable: VariableDraft) => void
  onRemove: (name: string) => void
  /** The edges a schema breaks, each with why */
  findBrokenEdges: (name: string, variable: VariableDraft) => readonly string[]
  /** The edges a save removes, because their variable is gone */
  removedEdges: readonly string[]
  /** The value of each variable in the last run */
  lastValues: Readonly<Record<string, unknown>>
}

/** Code reads a variable by its name, so a name follows the rules of JavaScript */
const NAME_PATTERN = /^[\p{ID_Start}_$][\p{ID_Continue}$]*$/u

const EMPTY_DRAFT: VariableDraft = {
  schema: "{}",
  example: "",
  hasMany: false,
}

/** The type a variable shows, or nothing while its schema has a mistake */
const findType = (item: VariableDraft): string | undefined => {
  const review = reviewSchemaDraft(item)

  return "schema" in review ? toPortType(review.schema) : undefined
}

/** Find why the user cannot add a variable with this name */
const findNameProblem = (
  name: string,
  variables: Readonly<Record<string, VariableDraft>>
): string | undefined => {
  if (read(name, variables) !== undefined) return `${name} exists`

  return NAME_PATTERN.test(name)
    ? undefined
    : "Start with a letter, then letters, digits and _"
}

/** The inputs of a node, or its outputs, each with the fields of its schema. */
const VariableList: FC<VariableListProps> = ({
  kind,
  variables,
  canAdd,
  openName,
  onOpen,
  onChange,
  onRemove,
  findBrokenEdges,
  removedEdges,
  lastValues,
}) => {
  const [newName, setNewName] = useState("")
  const nameProblem =
    newName === "" ? undefined : findNameProblem(newName, variables)
  const isNameReady = newName !== "" && nameProblem === undefined

  const add = () => {
    if (!isNameReady) return

    onChange(newName, EMPTY_DRAFT)
    onOpen(newName)
    setNewName("")
  }

  return (
    <>
      {Object.entries(variables).map(([name, item]) => {
        const type = findType(item)

        return (
          <Disclosure
            key={name}
            title={name}
            isOpen={name === openName}
            onChange={isOpen => {
              onOpen(isOpen ? name : undefined)
            }}
            toolbar={
              <>
                {type === undefined ? (
                  <span className="text-error">
                    <XIcon aria-label="Has a mistake" />
                  </span>
                ) : (
                  <span className={css["type"]}>{type}</span>
                )}
                {canAdd ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    aria-label={`Remove ${name}`}
                    onClick={() => {
                      onRemove(name)
                    }}>
                    Remove
                  </Button>
                ) : undefined}
              </>
            }>
            <SchemaForm
              draft={item}
              review={reviewSchemaDraft(item)}
              brokenEdges={findBrokenEdges(name, item)}
              lastValue={read(name, lastValues)}
              onChange={next => {
                onChange(name, { ...item, ...next })
              }}>
              {canAdd && kind === "inputs" ? (
                <Checkbox
                  isChecked={item.hasMany}
                  onChange={hasMany => {
                    onChange(name, { ...item, hasMany })
                  }}>
                  Takes several nodes
                </Checkbox>
              ) : undefined}
            </SchemaForm>
          </Disclosure>
        )
      })}
      {removedEdges.length === 0 ? undefined : (
        <div className={css["removed"]} role="status">
          <p>A save also removes:</p>
          {removedEdges.map(edge => (
            <p key={edge}>{edge}</p>
          ))}
        </div>
      )}
      {canAdd ? (
        <div className={css["add"]}>
          <Field
            label={kind === "inputs" ? "New input" : "New output"}
            description="Its name in the code, eg. rows"
            error={nameProblem}>
            <TextInput
              value={newName}
              onChange={event => {
                setNewName(event.target.value)
              }}
              onKeyDown={event => {
                // Else Enter saves the whole node. Ctrl+Enter still does
                if (event.key === "Enter" && !event.ctrlKey && !event.metaKey) {
                  event.preventDefault()
                  add()
                }
              }}
            />
          </Field>
          <Button
            className={css["add-button"]}
            variant="secondary"
            disabled={!isNameReady}
            onClick={add}>
            Add
          </Button>
        </div>
      ) : undefined}
    </>
  )
}

VariableList.displayName = "MTNTFlowVariableList"

export { VariableList }
