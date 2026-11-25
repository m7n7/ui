import { icons } from "@asd14/ui/icons"
import type { FC } from "react"

/**
 * The glyph icons of `icons`, by group, without the plain `ascii` characters.
 *
 * @example
 * <GlyphIcons />
 */
const GlyphIcons: FC = () => {
  const { ascii, ...groups } = icons

  return (
    <div className="flex flex-wrap items-start gap-2 font-mono">
      {Object.entries(groups).map(([name, group]) => (
        <dl key={name}>
          <dt className="font-bold">{name}</dt>
          {Object.entries(group).map(([key, icon]) => (
            <dd key={key}>
              <span aria-hidden="true">{icon}</span> {key}
            </dd>
          ))}
        </dl>
      ))}
    </div>
  )
}

export { GlyphIcons }
