import { Box, Button } from "@asd14/ui"
import type { FC } from "react"

type BoxGridItem = {
  /** The title of the Box, which also names the case it shows */
  title: string
  /** Overrides the `titleVariant` of the grid for this Box */
  titleVariant?: "legend" | "tab" | "reverse" | "rule"
  /** @default true */
  hasBorder?: boolean
  /** @default false */
  hasShadow?: boolean
}

type BoxGridProps = {
  /** The title style of every Box, unless its item sets one */
  titleVariant?:
    | "bar"
    | "legend"
    | "legend-center"
    | "legend-reverse"
    | "tab"
    | "reverse"
    | "rule"
  /** One Box per item, in a grid of 2 columns */
  items: BoxGridItem[]
  /**
   * What each Box gets beside the body: a `toolbar` with a Copy button, or a
   * `footer` with 2 links
   *
   * @default "toolbar"
   */
  slot?: "toolbar" | "footer"
}

/**
 * The same Box in each combination of border and shadow, for the sample of a
 * title style.
 *
 * @example
 * <BoxGrid
 *   titleVariant="legend"
 *   items={[{ title: "Border" }, { title: "No border", hasBorder: false }]}
 * />
 */
const BoxGrid: FC<BoxGridProps> = ({
  titleVariant,
  items,
  slot = "toolbar",
}) => (
  <div className="grid grid-cols-2 gap-2">
    {items.map(item => (
      <Box
        key={item.title}
        title={item.title}
        titleVariant={item.titleVariant ?? titleVariant}
        hasBorder={item.hasBorder}
        hasShadow={item.hasShadow}
        toolbar={
          slot === "toolbar" ? (
            <Button variant="ghost" size="inline">
              Copy
            </Button>
          ) : undefined
        }
        footer={
          slot === "footer" ? (
            <>
              <a href="#footer">Reset</a>
              <a href="#footer">Register</a>
            </>
          ) : undefined
        }>
        <div className="font-mono">const x = 1</div>
      </Box>
    ))}
  </div>
)

export { BoxGrid }
