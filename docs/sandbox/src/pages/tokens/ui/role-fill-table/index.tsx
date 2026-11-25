import { Table, useThemeTokens } from "@asd14/ui"
import type { FC } from "react"

import { findContrastRatio } from "../../utils/contrast.ts"
import { ROLES } from "../../utils/token-names.ts"
import { ContrastTags } from "../contrast-tags/index.tsx"
import css from "../tables.module.css"

/**
 * Show each role as a fill, with its on-role text on it, labelled with their
 * contrast. Names leave out the `--asd14-color-` prefix.
 *
 * @example
 * <RoleFillTable />
 */
const RoleFillTable: FC = () => {
  const values = useThemeTokens()

  return (
    <Table>
      <thead>
        <tr>
          <th>Role</th>
          <th>on-role on role</th>
        </tr>
      </thead>
      <tbody>
        {ROLES.map(role => (
          <tr key={role}>
            <td className={css["name"]}>{role}</td>
            <td>
              <ContrastTags
                foreground={`var(--asd14-color-on-${role})`}
                background={`var(--asd14-color-${role})`}
                ratio={findContrastRatio(
                  values[`--asd14-color-on-${role}`] ?? "",
                  values[`--asd14-color-${role}`] ?? ""
                )}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  )
}

export { RoleFillTable }
