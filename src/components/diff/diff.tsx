import { diffWords } from "diff"
import type { FC } from "react"

import css from "./diff.module.css"
import { cn } from "../../utils/cn.js"

type DiffProps = {
  /** The text before the change, eg. the value someone else saved */
  before: string
  /** The text after the change, eg. the user's draft */
  after: string
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
}

/**
 * Text that shows what changed between two versions, word by word. A removed
 * word sits on red and is struck through, an added one sits on green.
 *
 * It renders each removed word in a `<del>` and each added one in an `<ins>`,
 * so the change reaches a reader that ignores color.
 *
 * @example
 * import { Diff } from "@asd14/ui"
 *
 * <Diff before="The kit draws on a grid" after="The kit draws on a cell grid" />
 */
const Diff: FC<DiffProps> = ({ before, after, className }) => (
  <span className={cn(css["base"], className)}>
    {diffWords(before, after).map((change, index) => {
      // The changes keep their order, and the list never reorders, so the
      // index names each one
      const key = `${String(index)}:${change.value}`

      if (change.removed) {
        return (
          <del key={key} className={cn(css["removed"], "tone-error")}>
            {change.value}
          </del>
        )
      }

      if (change.added) {
        return (
          <ins key={key} className={cn(css["added"], "tone-success")}>
            {change.value}
          </ins>
        )
      }

      return <span key={key}>{change.value}</span>
    })}
  </span>
)

Diff.displayName = "ASD14Diff"

export { Diff }
export type { DiffProps }
