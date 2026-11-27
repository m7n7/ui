import type { FC, ReactNode } from "react"

import css from "./callout.module.css"
import { cn } from "../../utils/cn.js"
import { Box } from "../box/box.js"
import { AlertIcon } from "../icon/alert-icon.js"
import { InfoIcon } from "../icon/info-icon.js"
import { LightBulbIcon } from "../icon/light-bulb-icon.js"
import { ReportIcon } from "../icon/report-icon.js"
import { StopIcon } from "../icon/stop-icon.js"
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
  /** Sets the icon, the accent color and the default title */
  variant?: CalloutVariant
  /** Replaces the default title of the variant */
  title?: ReactNode
  className?: string
}

/**
 * GitHub-style callout, eg. a note or a warning next to the text it is about.
 * A Box with a `reverse` title and no frame: the icon and the title sit in a
 * badge in the first row, in the variant's color, and the fill marks the box.
 *
 * It is a `role="note"` named by its title. A static callout is never an
 * `alert`: screen readers would announce it as soon as the page loads.
 *
 * @example
 * ```tsx
 * <Callout variant="note">
 *   Highlights information that users should take into account.
 * </Callout>
 *
 * <Callout variant="warning" title="Custom Title">
 *   Critical content with a custom title.
 * </Callout>
 * ```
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
