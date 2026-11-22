import { CodeBlock, Heading } from "@asd14/ui"
import { ComponentTokens } from "@self/ui/component-tokens/index.tsx"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import { findCommentSummary } from "@self/utils/source.ts"
import type { FC } from "react"

import { META } from "./meta.ts"
import sidebarCss from "../../../../../src/ui/sidebar/sidebar.module.css?raw"
import sidebarSource from "../../../../../src/ui/sidebar/sidebar.tsx?raw"

const SIDEBAR_SUMMARY = findCommentSummary(sidebarSource, "Sidebar")

// Code alone, not rendered: the sidebar fills the height of the page
const APP_LAYOUT_CODE = `import {
  ColorSchemeSwitch,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@asd14/ui"
import type { ReactNode } from "react"

const AppLayout = ({ children }: { children: ReactNode }) => (
  <div className="flex">
    <Sidebar aria-label="Main">
      <SidebarHeader>ontology</SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Model</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              {/* eslint-disable-next-line jsx-a11y/anchor-has-content -- Base UI fills the anchor with the children */}
              <SidebarMenuButton isActive={true} render={<a href="#classes" />}>
                Classes
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              {/* eslint-disable-next-line jsx-a11y/anchor-has-content -- Base UI fills the anchor with the children */}
              <SidebarMenuButton render={<a href="#properties" />}>
                Properties
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <ColorSchemeSwitch />
      </SidebarFooter>
    </Sidebar>
    <main className="flex-1">{children}</main>
  </div>
)

export { AppLayout }
`

const SidebarPage: FC = () => (
  <>
    <PageHeader title={META.title}>
      <InlineCode text={SIDEBAR_SUMMARY} />
    </PageHeader>
    <ComponentTokens modules={[sidebarCss]} />
    <section className="grid grid-cols-1 gap-1">
      <Heading level={2}>App layout</Heading>
      <p className="m-0">
        <InlineCode text="`Sidebar` sits left of `<main>` in a flex row, and fills the height of the page. Each `SidebarMenuButton` renders a link, and `isActive` marks the current page." />
      </p>
      <CodeBlock>{APP_LAYOUT_CODE}</CodeBlock>
    </section>
  </>
)

export { SidebarPage }
