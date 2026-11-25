import { Table, useThemeTokens } from "@asd14/ui"
import type { FC } from "react"

import { findContrastRatio } from "../../utils/contrast.ts"
import { ROLES } from "../../utils/token-names.ts"
import { ContrastTags } from "../contrast-tags/index.tsx"
import css from "../tables.module.css"

/**
 * Show each role as a text color on each surface, labelled with their
 * contrast. The `hover` role is a fill, so its cells stay empty.
 *
 * @example
 * <RoleTextTable />
 */
const RoleTextTable: FC = () => {
  const values = useThemeTokens()
  const surfaces = Object.keys(values).filter(name =>
    name.startsWith("--asd14-bg-")
  )

  return (
    <Table>
      <thead>
        <tr>
          <th>Role</th>
          {surfaces.map(bg => (
            <th key={bg} className={css["name"]}>
              {bg.replace("--asd14-", "")}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {ROLES.map(role => (
          <tr key={role}>
            <td className={css["name"]}>{role}</td>
            {surfaces.map(bg => (
              <td key={bg}>
                {/* hover is a fill: it is not text on a surface */}
                {role === "hover" ? undefined : (
                  <ContrastTags
                    foreground={`var(--asd14-color-${role})`}
                    background={`var(${bg})`}
                    ratio={findContrastRatio(
                      values[`--asd14-color-${role}`] ?? "",
                      values[bg] ?? ""
                    )}
                  />
                )}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </Table>
  )
}

export { RoleTextTable }
