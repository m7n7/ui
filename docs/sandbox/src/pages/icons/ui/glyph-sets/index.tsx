import { glyphs } from "@asd14/ui/glyphs"
import type { FC } from "react"

/**
 * The glyphs of `glyphs`, by set.
 *
 * @example
 * <GlyphSets />
 */
const GlyphSets: FC = () => (
  <div className="flex flex-wrap items-start gap-2 font-mono">
    {Object.entries(glyphs).map(([name, set]) => (
      <dl key={name}>
        <dt className="font-bold">{name}</dt>
        {Object.entries(set).map(([key, glyph]) => (
          <dd key={key}>
            <span aria-hidden="true">{glyph}</span> {key}
          </dd>
        ))}
      </dl>
    ))}
  </div>
)

export { GlyphSets }
