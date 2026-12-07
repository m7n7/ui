import { Collapsible } from "@base-ui/react/collapsible"
import type { FC, ReactNode } from "react"

import css from "./disclosure.module.css"
import { cn } from "../../utils/cn.js"
import { Box } from "../box/box.js"

type DisclosureProps = {
  /** The body, shown while the disclosure is open */
  children: ReactNode
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
  /** Text of the one-row summary, after the `▶` or `▼` */
  title: string
  /** Whether the body shows. Pass it with `onChange` */
  isOpen?: boolean
  /**
   * Whether the body shows at first, when the disclosure keeps its own state
   *
   * @default false
   */
  defaultIsOpen?: boolean
  /** Disclosure calls it with the new state when the user opens or closes the body */
  onChange?: (isOpen: boolean) => void
}

/**
 * Box with a one-row summary in its title row, that shows and hides the body.
 * The summary starts with `▶` while closed and `▼` while open. Base UI owns
 * the keys, the focus and the ARIA.
 *
 * @example
 * <Disclosure title="Properties">
 *   <p>name, comment, subClassOf</p>
 * </Disclosure>
 */
const Disclosure: FC<DisclosureProps> = ({
  children,
  className,
  title,
  isOpen,
  defaultIsOpen = false,
  onChange,
}) => (
  <Collapsible.Root
    className={cn(css["base"], className)}
    open={isOpen}
    defaultOpen={defaultIsOpen}
    onOpenChange={onChange}>
    <Box
      title={
        <Collapsible.Trigger className={css["summary"]}>
          <span className={css["title"]}>{title}</span>
        </Collapsible.Trigger>
      }>
      {/* Base UI unmounts the panel while closed, so the Box hides its body */}
      <Collapsible.Panel className={css["body"]}>{children}</Collapsible.Panel>
    </Box>
  </Collapsible.Root>
)

Disclosure.displayName = "ASD14Disclosure"

export { Disclosure }
export type { DisclosureProps }
