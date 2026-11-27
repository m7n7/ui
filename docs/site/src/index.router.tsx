import { Example } from "@self/features/example/index.tsx"
import { HomeLayout } from "@self/layouts/home/index.tsx"
import { PageLayout } from "@self/layouts/page/index.tsx"
import BoxPage from "@self/pages/box/index.mdx"
import CalloutPage from "@self/pages/callout/index.mdx"
import CheckboxPage from "@self/pages/checkbox/index.mdx"
import CodeBlockPage from "@self/pages/code-block/index.mdx"
import ComboboxPage from "@self/pages/combobox/index.mdx"
import DialogPage from "@self/pages/dialog/index.mdx"
import DisclosurePage from "@self/pages/disclosure/index.mdx"
import FieldPage from "@self/pages/field/index.mdx"
import GridPage from "@self/pages/grid/index.mdx"
import GridBoxPage from "@self/pages/grid-box/index.mdx"
import HeadingPage from "@self/pages/heading/index.mdx"
import HomePage from "@self/pages/home/index.mdx"
import IconsPage from "@self/pages/icons/index.mdx"
import InputPage from "@self/pages/input/index.mdx"
import IsoStackPage from "@self/pages/iso-stack/index.mdx"
import LabelPage from "@self/pages/label/index.mdx"
import LinkPage from "@self/pages/link/index.mdx"
import NotFoundPage from "@self/pages/not-found/index.mdx"
import { META as NOT_FOUND_META } from "@self/pages/not-found/meta.ts"
import PasswordInputPage from "@self/pages/password-input/index.mdx"
import PopoverPage from "@self/pages/popover/index.mdx"
import { PowerlinePage } from "@self/pages/powerline/index.tsx"
import ProsePage from "@self/pages/prose/index.mdx"
import RadioPage from "@self/pages/radio/index.mdx"
import ReadMorePage from "@self/pages/read-more/index.mdx"
import ResponsivenessPage from "@self/pages/responsiveness/index.mdx"
import SegmentedControlPage from "@self/pages/segmented-control/index.mdx"
import SidebarPage from "@self/pages/sidebar/index.mdx"
import SpinnerPage from "@self/pages/spinner/index.mdx"
import TablePage from "@self/pages/table/index.mdx"
import { TabsPage } from "@self/pages/tabs/index.tsx"
import TagPage from "@self/pages/tag/index.mdx"
import TextareaPage from "@self/pages/textarea/index.mdx"
import ThemesPage from "@self/pages/themes/index.mdx"
import TokensPage from "@self/pages/tokens/index.mdx"
import TreePage from "@self/pages/tree/index.mdx"
import TypePage from "@self/pages/type/index.mdx"
import { ComponentHeader } from "@self/ui/component-header/index.tsx"
import { ComponentTokens } from "@self/ui/component-tokens/index.tsx"
import { MDX_COMPONENTS } from "@self/ui/mdx-components/index.ts"
import { COMPONENT_PAGES } from "@self/utils/component-pages.ts"
import { PAGE_METAS } from "@self/utils/pages.ts"
import type { FC } from "react"
import {
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router"

import { ErrorBoundary, Layout } from "./index.layout.tsx"

/*
 * A component's page, in `src/components/<name>/docs/`, never imports the docs
 * site: the site passes it the parts it renders
 */
const COMPONENT_PAGE_COMPONENTS = {
  ...MDX_COMPONENTS,
  ComponentHeader,
  ComponentTokens,
  Example,
}

// A data router, so the root layout can restore the scroll and catch errors
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<Layout />} errorElement={<ErrorBoundary />}>
      {/* Entry */}
      <Route element={<HomeLayout />}>
        <Route
          path={PAGE_METAS.home.path}
          element={<HomePage components={MDX_COMPONENTS} />}
        />
      </Route>

      {/* Docs pages */}
      <Route element={<PageLayout />}>
        <Route
          path={PAGE_METAS.grid.path}
          element={<GridPage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.icons.path}
          element={<IconsPage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.prose.path}
          element={<ProsePage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.responsiveness.path}
          element={<ResponsivenessPage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.themes.path}
          element={<ThemesPage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.tokens.path}
          element={<TokensPage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.type.path}
          element={<TypePage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.box.path}
          element={<BoxPage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.dialog.path}
          element={<DialogPage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.disclosure.path}
          element={<DisclosurePage components={MDX_COMPONENTS} />}
        />
        <Route path={PAGE_METAS.tabs.path} element={<TabsPage />} />
        <Route
          path={PAGE_METAS.gridBox.path}
          element={<GridBoxPage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.sidebar.path}
          element={<SidebarPage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.checkbox.path}
          element={<CheckboxPage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.combobox.path}
          element={<ComboboxPage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.field.path}
          element={<FieldPage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.input.path}
          element={<InputPage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.label.path}
          element={<LabelPage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.passwordInput.path}
          element={<PasswordInputPage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.link.path}
          element={<LinkPage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.popover.path}
          element={<PopoverPage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.radio.path}
          element={<RadioPage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.textarea.path}
          element={<TextareaPage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.segmentedControl.path}
          element={<SegmentedControlPage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.callout.path}
          element={<CalloutPage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.codeBlock.path}
          element={<CodeBlockPage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.heading.path}
          element={<HeadingPage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.isoStack.path}
          element={<IsoStackPage components={MDX_COMPONENTS} />}
        />
        <Route path={PAGE_METAS.powerline.path} element={<PowerlinePage />} />
        <Route
          path={PAGE_METAS.readMore.path}
          element={<ReadMorePage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.spinner.path}
          element={<SpinnerPage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.table.path}
          element={<TablePage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.tag.path}
          element={<TagPage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.tree.path}
          element={<TreePage components={MDX_COMPONENTS} />}
        />

        {COMPONENT_PAGES.map(({ id, meta, Content }) => (
          <Route
            key={id}
            path={meta.path}
            element={<Content components={COMPONENT_PAGE_COMPONENTS} />}
          />
        ))}
        {/* Every other path */}
        <Route
          path={NOT_FOUND_META.path}
          element={<NotFoundPage components={MDX_COMPONENTS} />}
        />
      </Route>
    </Route>
  )
)

/** Render the page of the current URL, in its layouts */
const AppRouter: FC = () => <RouterProvider router={router} />

export { AppRouter }
