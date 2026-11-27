import { Box } from "@asd14/ui"
import type { FC, ReactNode } from "react"

import css from "./from-a-component.module.css"

// A component that renders a Box, and colors its title red
const Note: FC<{ children: ReactNode }> = ({ children }) => (
  <Box title="Note" classNames={{ title: css["title"] }}>
    {children}
  </Box>
)

const FromAComponent: FC = () => <Note>The title takes the error color.</Note>

export { FromAComponent }
