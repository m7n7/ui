import { Heading, Table, useThemeTokens } from "@asd14/ui"
import { Chip } from "@self/ui/chip/index.tsx"
import type { FC } from "react"

import css from "../tables.module.css"

type PaletteGroup = {
  /** The heading over the table, eg. `Darks` */
  title: string
  /** The palette tokens, eg. `--asd14-dark0` */
  names: string[]
}

type PalettePairProps = {
  left: PaletteGroup
  right: PaletteGroup
}

/**
 * Show two palette tables side by side, each under its own heading: a chip
 * left of the value of each color. The palette sits on the theme element, so
 * the chip resolves the same in either scheme.
 *
 * @example
 * <PalettePair
 *   left={{ title: "Darks", names: ["--asd14-dark0"] }}
 *   right={{ title: "Lights", names: ["--asd14-light0"] }}
 * />
 */
const PalettePair: FC<PalettePairProps> = ({ left, right }) => {
  const values = useThemeTokens()

  return (
    <div className={css["pair"]}>
      {[left, right].map(({ title, names }) => (
        <div key={title}>
          <Heading level={3}>{title}</Heading>
          <Table className={css["palette"]}>
            <thead>
              <tr>
                <th>Token</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              {names.map(name => (
                <tr key={name}>
                  <td className={css["name"]}>{name}</td>
                  <td>
                    <Chip background={`var(${name})`} /> {values[name] ?? ""}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      ))}
    </div>
  )
}

export { PalettePair }
export type { PaletteGroup, PalettePairProps }
