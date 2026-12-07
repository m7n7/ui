import { DescriptionList } from "@mtnt/ui"
import { GLYPHS } from "@mtnt/ui/glyphs"
import type { FC } from "react"

/**
 * The glyphs of `GLYPHS`, by set.
 *
 * @example
 * <GlyphSets />
 */
const GlyphSets: FC = () => (
  <div className="flex flex-wrap items-start gap-2">
    {Object.entries(GLYPHS).map(([name, set]) => (
      <DescriptionList
        key={name}
        layout="stacked"
        items={[
          {
            term: name,
            details: Object.entries(set).map(([key, glyph]) => (
              <>
                <span aria-hidden="true">{glyph}</span> {key}
              </>
            )),
          },
        ]}
      />
    ))}
  </div>
)

export { GlyphSets }
