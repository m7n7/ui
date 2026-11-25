import { Table, useThemeTokens } from "@asd14/ui"
import type { FC } from "react"

import { findContrastRatio } from "../../utils/contrast.ts"
import { ContrastTags } from "../contrast-tags/index.tsx"
import css from "../tables.module.css"

/**
 * Show each text color, a row, on each surface, a column, drawn in those
 * colors and labelled with their contrast. Names leave out the `--asd14-`
 * prefix.
 *
 * @example
 * <ContrastMatrix />
 */
const ContrastMatrix: FC = () => {
  const values = useThemeTokens()
  const names = Object.keys(values)
  const surfaces = names.filter(name => name.startsWith("--asd14-bg-"))
  const texts = names.filter(name => name.startsWith("--asd14-fg-"))

  return (
    <Table>
      <thead>
        <tr>
          <th>Text</th>
          {surfaces.map(bg => (
            <th key={bg} className={css["name"]}>
              {bg.replace("--asd14-", "")}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {texts.map(fg => (
          <tr key={fg}>
            <td className={css["name"]}>{fg.replace("--asd14-", "")}</td>
            {surfaces.map(bg => (
              <td key={bg}>
                <ContrastTags
                  foreground={`var(${fg})`}
                  background={`var(${bg})`}
                  ratio={findContrastRatio(values[fg] ?? "", values[bg] ?? "")}
                />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </Table>
  )
}

export { ContrastMatrix }
