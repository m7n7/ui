import { HomeLayout } from "@self/layouts/home/index.tsx"
import { PageLayout } from "@self/layouts/page/index.tsx"
import { BoxPage } from "@self/pages/box/index.tsx"
import { ButtonPage } from "@self/pages/button/index.tsx"
import { CalloutPage } from "@self/pages/callout/index.tsx"
import { CheckboxPage } from "@self/pages/checkbox/index.tsx"
import { CodeBlockPage } from "@self/pages/code-block/index.tsx"
import { ColorSchemeSwitchPage } from "@self/pages/color-scheme-switch/index.tsx"
import { ComboboxPage } from "@self/pages/combobox/index.tsx"
import { DialogPage } from "@self/pages/dialog/index.tsx"
import { DisclosurePage } from "@self/pages/disclosure/index.tsx"
import { FieldPage } from "@self/pages/field/index.tsx"
import { GridPage } from "@self/pages/grid/index.tsx"
import { GridBlockPage } from "@self/pages/grid-block/index.tsx"
import { HeadingPage } from "@self/pages/heading/index.tsx"
import { HomePage } from "@self/pages/home/index.tsx"
import { IconsPage } from "@self/pages/icons/index.tsx"
import { InputPage } from "@self/pages/input/index.tsx"
import { IsoStackPage } from "@self/pages/iso-stack/index.tsx"
import { LabelPage } from "@self/pages/label/index.tsx"
import { NotFoundPage } from "@self/pages/not-found/index.tsx"
import { PasswordInputPage } from "@self/pages/password-input/index.tsx"
import { ProsePage } from "@self/pages/prose/index.tsx"
import { RadioPage } from "@self/pages/radio/index.tsx"
import { SidebarPage } from "@self/pages/sidebar/index.tsx"
import { TablePage } from "@self/pages/table/index.tsx"
import { TabsPage } from "@self/pages/tabs/index.tsx"
import { TagPage } from "@self/pages/tag/index.tsx"
import { TextareaPage } from "@self/pages/textarea/index.tsx"
import { TokensPage } from "@self/pages/tokens/index.tsx"
import { TreePage } from "@self/pages/tree/index.tsx"
import { TriStateSwitchPage } from "@self/pages/tri-state-switch/index.tsx"
import { TypePage } from "@self/pages/type/index.tsx"
import { ROUTES } from "@self/utils/routes.ts"
import type { FC } from "react"
import {
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router"

import { ErrorBoundary, Layout } from "./index.layout.tsx"

// A data router, so the root layout can restore the scroll and catch errors
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<Layout />} errorElement={<ErrorBoundary />}>
      {/* Entry */}
      <Route element={<HomeLayout />}>
        <Route path={ROUTES.home} element={<HomePage />} />
      </Route>

      {/* Docs pages */}
      <Route element={<PageLayout />}>
        <Route path={ROUTES.grid} element={<GridPage />} />
        <Route path={ROUTES.icons} element={<IconsPage />} />
        <Route path={ROUTES.prose} element={<ProsePage />} />
        <Route path={ROUTES.tokens} element={<TokensPage />} />
        <Route path={ROUTES.type} element={<TypePage />} />
        <Route path={ROUTES.box} element={<BoxPage />} />
        <Route path={ROUTES.dialog} element={<DialogPage />} />
        <Route path={ROUTES.disclosure} element={<DisclosurePage />} />
        <Route path={ROUTES.tabs} element={<TabsPage />} />
        <Route path={ROUTES.gridBlock} element={<GridBlockPage />} />
        <Route path={ROUTES.sidebar} element={<SidebarPage />} />
        <Route path={ROUTES.button} element={<ButtonPage />} />
        <Route path={ROUTES.checkbox} element={<CheckboxPage />} />
        <Route
          path={ROUTES.colorSchemeSwitch}
          element={<ColorSchemeSwitchPage />}
        />
        <Route path={ROUTES.combobox} element={<ComboboxPage />} />
        <Route path={ROUTES.field} element={<FieldPage />} />
        <Route path={ROUTES.input} element={<InputPage />} />
        <Route path={ROUTES.label} element={<LabelPage />} />
        <Route path={ROUTES.passwordInput} element={<PasswordInputPage />} />
        <Route path={ROUTES.radio} element={<RadioPage />} />
        <Route path={ROUTES.textarea} element={<TextareaPage />} />
        <Route path={ROUTES.triStateSwitch} element={<TriStateSwitchPage />} />
        <Route path={ROUTES.callout} element={<CalloutPage />} />
        <Route path={ROUTES.codeBlock} element={<CodeBlockPage />} />
        <Route path={ROUTES.heading} element={<HeadingPage />} />
        <Route path={ROUTES.isoStack} element={<IsoStackPage />} />
        <Route path={ROUTES.table} element={<TablePage />} />
        <Route path={ROUTES.tag} element={<TagPage />} />
        <Route path={ROUTES.tree} element={<TreePage />} />

        {/* Every other path */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Route>
  )
)

/** Render the page of the current URL, in its layouts */
const AppRouter: FC = () => <RouterProvider router={router} />

export { AppRouter }
