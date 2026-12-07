import type { FC, ReactNode } from "react"

import css from "./callout.module.css"
import { cn } from "../../utils/cn.js"
import { Box } from "../box/box.js"
import {
  AlertIcon,
  InfoIcon,
  LightBulbIcon,
  ReportIcon,
  StopIcon,
} from "../icon/index.js"
import type { Tone } from "../types.js"

type CalloutVariant = "note" | "tip" | "important" | "warning" | "caution"

// Each variant's icon, default title and tone. The names follow GitHub's
// alerts, eg. `> [!CAUTION]`, which takes the error tone
const VARIANTS: Record<
  CalloutVariant,
  { icon: ReactNode; label: string; tone: Tone }
> = {
  note: { icon: <InfoIcon />, label: "Note", tone: "info" },
  tip: { icon: <LightBulbIcon />, label: "Tip", tone: "success" },
  important: { icon: <ReportIcon />, label: "Important", tone: "important" },
  warning: { icon: <AlertIcon />, label: "Warning", tone: "warning" },
  caution: { icon: <StopIcon />, label: "Caution", tone: "error" },
}

type CalloutProps = {
  children: ReactNode
  /**
   * Sets the icon, the default title and the tone of the badge: `note` takes
   * info, `tip` success, `important` important, `warning` warning and
   * `caution` error, as GitHub names its alerts
   *
   * @default "note"
   */
  variant?: CalloutVariant
  /** Replaces the default title of the variant */
  title?: ReactNode
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
}

/**
 * GitHub-style callout, eg. a note or a warning next to the text it is about.
 * A Box with a `reverse` title, a shadow and no border: the icon and the title
 * sit in a badge in the first row, in the variant's color, and the fill marks
 * the box.
 *
 * It is a `role="note"` named by its title. A static callout is never an
 * `alert`: screen readers would announce it as soon as the page loads.
 *
 * @example
 * import { Callout } from "@asd14/ui"
 *
 * <Callout variant="warning">The import replaces every row.</Callout>
 */
const Callout: FC<CalloutProps> = ({
  children,
  variant = "note",
  title,
  className,
}) => (
  <Box
    className={cn(css["base"], className)}
    tone={VARIANTS[variant].tone}
    role="note"
    title={
      <span className={css["badge"]}>
        {VARIANTS[variant].icon}
        {title ?? (
          <span className={css["default-title"]}>
            {VARIANTS[variant].label}
          </span>
        )}
      </span>
    }
    titleVariant="reverse"
    hasShadow={true}>
    {children}
  </Box>
)

Callout.displayName = "ASD14Callout"

export { Callout }
export type { CalloutProps, CalloutVariant }
