import { Box, Button, Callout, Infotip, ThemeScope } from "@asd14/ui"
import type { FC } from "react"

import css from "./index.module.css"

type ThemePreviewProps = {
  scheme: "dark" | "light"
}

/**
 * Draw a few components in the theme in use and one scheme, whatever the
 * page's own, in a Box without a title: two Buttons, a link, an Infotip and a
 * Callout.
 *
 * @example
 * <ThemePreview scheme="light" />
 */
const ThemePreview: FC<ThemePreviewProps> = ({ scheme }) => (
  <ThemeScope className={css["base"]} colorScheme={scheme}>
    <Box>
      <div className="grid gap-1">
        <p className="m-0 font-bold">{scheme === "dark" ? "Dark" : "Light"}</p>
        <div className="flex flex-wrap items-start gap-2">
          <Button>Save</Button>
          <Button variant="ghost">Cancel</Button>
        </div>
        <p className="m-0">
          A <a href="#in-code">link</a>, and a note{" "}
          <Infotip aria-label="About the note">
            The note takes the scheme of its preview.
          </Infotip>
        </p>
        <Callout variant="tip">The accent marks what matters.</Callout>
      </div>
    </Box>
  </ThemeScope>
)

export { ThemePreview }
export type { ThemePreviewProps }
