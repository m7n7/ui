import {
  Box,
  Button,
  Callout,
  Checkbox,
  Combobox,
  Disclosure,
  Field,
  FieldGroup,
  Heading,
  Input,
  Label,
  MarkGithubIcon,
  PasswordInput,
  Radio,
  RadioGroup,
  Table,
  Textarea,
  Tree,
} from "@asd14/ui"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { formatDocumentTitle } from "@self/utils/page-meta.ts"
import { ROUTES } from "@self/utils/routes.ts"
import { useEffect, useRef, useState } from "react"
import type { FC, ReactNode, SubmitEvent } from "react"
import { Link } from "react-router"
import { META } from "./meta.ts"

type SectionProps = {
  /** The anchor of the section, eg. "lists" for `#lists` */
  id: string
  title: string
  children: ReactNode
}

/**
 * A section of the page: its heading, with the id the Contents link to, and
 * its prose. The last child of a section takes `m-0`, so the sections stay 2
 * rows apart.
 */
const Section: FC<SectionProps> = ({ id, title, children }) => (
  <section className="grid gap-1">
    <Heading level={2} id={id}>
      {title}
    </Heading>
    <div>{children}</div>
  </section>
)

type PrincipleProps = {
  title: string
  summary: string
  /** The page that shows the principle */
  path: string
}

/** A principle of the kit, and a link to the page that shows it */
const Principle: FC<PrincipleProps> = ({ title, summary, path }) => (
  <>
    <Heading level={3}>{title}</Heading>
    <p className="m-0">
      <InlineCode text={summary} />
    </p>
    <p>
      <Link to={path}>{path}</Link>
    </p>
  </>
)

/** The account the sign-in form accepts */
const DEMO_ACCOUNT = { email: "demo@example.com", password: "gruvbox" }

const PASSWORD_MIN_LENGTH = 6

type SignInErrors = {
  email?: string
  password?: string
}

type SignInStatus = "idle" | "pending" | "signed-in" | "rejected" | "github"

/** The errors of the typed email and password, by field name */
const validateSignIn = (email: string, password: string): SignInErrors => ({
  ...(email === ""
    ? { email: "Type your email" }
    : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ? {}
      : { email: "Type an email, eg. ada@example.com" }),
  ...(password.length < PASSWORD_MIN_LENGTH
    ? { password: `Type at least ${String(PASSWORD_MIN_LENGTH)} characters` }
    : {}),
})

/** The text of a form entry, or "" for a file or a missing entry */
const readText = (value: FormDataEntryValue | null): string =>
  typeof value === "string" ? value : ""

/** The result of the last sign-in, above the fields */
const SignInResult: FC<{ status: SignInStatus }> = ({ status }) => {
  if (status === "signed-in") {
    return (
      <Callout className="mb-2" variant="tip" title="Signed in">
        Welcome back, {DEMO_ACCOUNT.email}.
      </Callout>
    )
  }

  if (status === "rejected") {
    return (
      <Callout className="mb-2" variant="caution">
        Email or password is wrong.
      </Callout>
    )
  }

  if (status === "github") {
    return (
      <Callout className="mb-2" variant="note">
        The sandbox signs in by email only.
      </Callout>
    )
  }

  return undefined
}

/**
 * A sign-in form on the client, with no network: it checks the fields on
 * submit, waits a second, then accepts the demo account only.
 */
const SignInForm: FC = () => {
  const [errors, setErrors] = useState<SignInErrors>({})
  const [status, setStatus] = useState<SignInStatus>("idle")
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined)
  const isPending = status === "pending"

  // Stop the wait when the page leaves
  useEffect(
    () => () => {
      clearTimeout(timeoutRef.current)
    },
    []
  )

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    const form = event.currentTarget
    const data = new FormData(form)
    const email = readText(data.get("email")).trim()
    const password = readText(data.get("password"))
    const nextErrors = validateSignIn(email, password)
    const invalidName = Object.keys(nextErrors)[0]

    setErrors(nextErrors)

    if (invalidName !== undefined) {
      setStatus("idle")
      form.querySelector<HTMLInputElement>(`[name="${invalidName}"]`)?.focus()

      return
    }

    setStatus("pending")
    timeoutRef.current = setTimeout(() => {
      const isDemo =
        email === DEMO_ACCOUNT.email && password === DEMO_ACCOUNT.password

      setStatus(isDemo ? "signed-in" : "rejected")
    }, 1000)
  }

  // A field clears its error as soon as the user edits it
  const clearError = (name: keyof SignInErrors) => () => {
    setErrors(({ [name]: _, ...rest }) => rest)
  }

  return (
    <Box
      className="max-width-md"
      title="Sign in"
      titleVariant="tab"
      hasShadow={true}
      footer={
        <>
          <a href="#forms">Forgot password?</a>
          <a href="#forms">Create an account</a>
        </>
      }>
      {/* The live region mounts before any result, so screen readers read each new one */}
      <div aria-live="polite">
        <SignInResult status={status} />
      </div>
      <form noValidate={true} aria-busy={isPending} onSubmit={handleSubmit}>
        <FieldGroup orientation="horizontal">
          <Field label="Email" error={errors.email}>
            <Input
              name="email"
              type="email"
              autoComplete="username"
              placeholder="ada@example.com"
              onChange={clearError("email")}
            />
          </Field>
          <Field
            label="Password"
            description={`At least ${String(PASSWORD_MIN_LENGTH)} characters`}
            error={errors.password}>
            <PasswordInput
              name="password"
              autoComplete="current-password"
              onChange={clearError("password")}
            />
          </Field>
          <Checkbox>Remember me</Checkbox>
          <hr className="m-0" />
          <div className="flex flex-wrap items-center gap-1">
            <Button type="submit" disabled={isPending}>
              {isPending ? "Signing in…" : "Sign in"}
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setStatus("github")
              }}>
              <MarkGithubIcon /> Sign in with GitHub
            </Button>
          </div>
        </FieldGroup>
      </form>
    </Box>
  )
}

// The pick of the Combobox and of the RadioGroup, which take no default
const ExampleForm: FC = () => {
  const [font, setFont] = useState<string | undefined>("jetbrains-mono")
  const [scheme, setScheme] = useState<string | undefined>("system")

  return (
    <form
      className="grid gap-2"
      onSubmit={event => {
        event.preventDefault()
      }}>
      <div className="grid grid-cols-2 gap-2">
        <div className="grid gap-1">
          <Label htmlFor="home-name">Name</Label>
          <Input id="home-name" placeholder="@asd14/ui" />
        </div>
        <div className="grid gap-1">
          <Label htmlFor="home-version">Version</Label>
          <Input id="home-version" defaultValue="1.0.0" aria-invalid="true" />
        </div>
      </div>
      <div className="grid gap-1">
        <Label htmlFor="home-comment">Comment</Label>
        <Textarea
          id="home-comment"
          rows={3}
          defaultValue="Three rows of text, and half a row above and below them."
        />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="grid gap-1">
          <Label htmlFor="home-font">Text font</Label>
          <Combobox
            id="home-font"
            groups={[
              {
                items: [
                  { value: "jetbrains-mono", label: "JetBrains Mono" },
                  { value: "fira-code", label: "Fira Code" },
                  { value: "monaspace-neon", label: "Monaspace Neon" },
                ],
              },
            ]}
            value={font}
            onChange={setFont}
          />
        </div>
        <RadioGroup label="Color scheme" value={scheme} onChange={setScheme}>
          <Radio value="dark">Dark</Radio>
          <Radio value="light">Light</Radio>
          <Radio value="system">System</Radio>
        </RadioGroup>
      </div>
      <div className="grid gap-1">
        <Checkbox defaultIsChecked={true}>Cast the shadow</Checkbox>
        <Checkbox>Draw the grid</Checkbox>
        <Checkbox disabled={true}>Round the corners</Checkbox>
      </div>
      <div className="flex flex-wrap items-start gap-2">
        <Button type="submit">Save</Button>
        <Button variant="secondary">Preview</Button>
        <Button variant="outline">Cancel</Button>
        <Button variant="ghost">Reset</Button>
        <Button variant="destructive">Delete</Button>
        <Button variant="link">Help</Button>
      </div>
    </form>
  )
}

/**
 * The first page: one long page that shows each element of the kit on the
 * grid, section by section. The home layout draws the title block above it.
 */
const HomePage: FC = () => (
  <>
    <title>{formatDocumentTitle(META.title)}</title>
    <Section id="contents" title="Contents">
      <ol className="m-0">
        <li>
          <Link to="#introduction">Introduction</Link>
        </li>
        <li>
          <Link to="#the-basics">The basics</Link>
        </li>
        <li>
          <Link to="#lists">Lists</Link>
        </li>
        <li>
          <Link to="#tables">Tables</Link>
        </li>
        <li>
          <Link to="#forms">Forms</Link>
        </li>
        <li>
          <Link to="#grids">Grids</Link>
        </li>
        <li>
          <Link to="#ascii-drawings">ASCII drawings</Link>
        </li>
        <li>
          <Link to="#media">Media</Link>
        </li>
        <li>
          <Link to="#discussion">Discussion</Link>
        </li>
      </ol>
    </Section>

    <Section id="introduction" title="Introduction">
      <p>
        @asd14/ui is a kit of React components in the look of a terminal. Each
        component sits on a grid of cells. A cell is 8px wide and 16px high: one
        glyph of the text font at 13.333px.
      </p>
      <p>
        The colors come from the Gruvbox palette, in a dark and a light scheme.
        Base UI is the one behavior library: it owns the keys, the focus and the
        ARIA.
      </p>
      <p>
        The UI draws its lines, blocks and shapes with plain characters, eg.{" "}
        <code>┌─┐</code> and <code>▒</code>. Cell Lines, a font built from the
        bitmaps of Gohu, draws them on the pixels of the CSS lines, so a glyph
        meets a border.
      </p>
      <p className="m-0">
        The layout of this page follows{" "}
        <a href="https://owickstrom.github.io/the-monospace-web/">
          The Monospace Web
        </a>{" "}
        by Oskar Wickström.
      </p>
    </Section>

    <Section id="the-basics" title="The basics">
      <p>
        This is a paragraph. Each line of text takes one row. The kit loads no
        italic face, so <em>emphasis</em> takes an underline.{" "}
        <strong>Strong</strong> text is bold. <code>code</code> keeps the text
        font, on a fill. A <Link to={ROUTES.prose}>link</Link> takes the accent
        color and an underline. On hover, its colors swap.
      </p>
      <p>A rule takes one row of glyphs:</p>
      <hr />
      <p>A Disclosure hides its body until the user opens it:</p>
      <Disclosure title="What the body contains">
        <p>Any content. The body pads by one cell, as a Box does.</p>
      </Disclosure>
      <Callout variant="tip">
        A Callout stands next to the text it is about.
      </Callout>
      <p className="m-0">The Callout keeps 2 rows above and below.</p>
    </Section>

    <Section id="lists" title="Lists">
      <p>A list marker is one glyph and a space:</p>
      <ul>
        <li>Box</li>
        <li>Disclosure</li>
        <li>GridBlock</li>
        <li>Sidebar</li>
      </ul>
      <p>An ordered list joins the counts of its parents:</p>
      <ol>
        <li>
          Install the kit
          <ol>
            <li>
              <code>npm install @asd14/ui @base-ui/react</code>
            </li>
          </ol>
        </li>
        <li>
          Import its styles
          <ol>
            <li>
              <code>@import &quot;@asd14/ui&quot;</code>
            </li>
          </ol>
        </li>
        <li>Render one ThemeProvider around the app</li>
      </ol>
      <p>A nested list starts under the text of its parent:</p>
      <ul>
        <li>
          Fonts
          <ul>
            <li>
              Text fonts
              <ul>
                <li>JetBrains Mono</li>
                <li>Fira Code</li>
                <li>Monaspace Neon</li>
              </ul>
            </li>
            <li>Cell Lines</li>
          </ul>
        </li>
        <li>Colors</li>
      </ul>
      <p>A Tree draws the lines between its levels:</p>
      <Tree
        items={[
          {
            label: <b>src/</b>,
            children: [
              { label: "design-system/" },
              { label: "hooks/" },
              { label: "icons/" },
              { label: "ui/" },
              { label: "utils/" },
            ],
          },
        ]}
      />
    </Section>

    <Section id="tables" title="Tables">
      <p>
        A Table draws its lines on the pixels of <code>│</code> and{" "}
        <code>─</code>. Each cell is whole cells.
      </p>
      <Table>
        <thead>
          <tr>
            <th>Token</th>
            <th>Value</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>--asd14-unit-column</td>
            <td className="text-right">8px</td>
          </tr>
          <tr>
            <td>--asd14-unit-row</td>
            <td className="text-right">16px</td>
          </tr>
          <tr>
            <td>--asd14-font-size-mono</td>
            <td className="text-right">13.333px</td>
          </tr>
          <tr>
            <td>--asd14-font-size-mono-double</td>
            <td className="text-right">26.667px</td>
          </tr>
          <tr>
            <td>--asd14-border-width-thin</td>
            <td className="text-right">1px</td>
          </tr>
          <tr>
            <td>--asd14-radius-sm</td>
            <td className="text-right">2px</td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={2}>8px / 0.6 = 13.333px</td>
          </tr>
        </tfoot>
      </Table>
    </Section>

    <Section id="forms" title="Forms">
      <div className="grid gap-2">
        <p className="m-0">
          Each control is whole cells. A Label sits one row above its control.
          Sign in as <code>demo@example.com</code> with the password{" "}
          <code>gruvbox</code>. Any other password shows the error.
        </p>
        <SignInForm />
        <div className="grid gap-1">
          <Heading level={3}>More controls</Heading>
          <ExampleForm />
        </div>
      </div>
    </Section>

    <Section id="grids" title="Grids">
      <p>
        <code>grid-cols-N</code> splits a row into N columns of whole cells.{" "}
        <code>gap-N</code> sets N rows between rows and N columns between
        columns. <code>col-span-N</code> stretches a child over N columns and
        the gaps between them.
      </p>
      <div className="grid gap-1">
        <div className="grid grid-cols-1 gap-1">
          <Box>1/1</Box>
        </div>
        <div className="grid grid-cols-2 gap-1">
          <Box>1/2</Box>
          <Box>2/2</Box>
        </div>
        <div className="grid grid-cols-3 gap-1">
          <Box>1/3</Box>
          <Box>2/3</Box>
          <Box>3/3</Box>
        </div>
        <div className="grid grid-cols-4 gap-1">
          <Box>1/4</Box>
          <Box>2/4</Box>
          <Box>3/4</Box>
          <Box>4/4</Box>
        </div>
        <div className="grid grid-cols-6 gap-1">
          <Box>1/6</Box>
          <Box>2/6</Box>
          <Box>3/6</Box>
          <Box>4/6</Box>
          <Box>5/6</Box>
          <Box>6/6</Box>
        </div>
        <div className="grid grid-cols-3 gap-1">
          <Box>col-span-1</Box>
          <Box className="col-span-2">col-span-2</Box>
        </div>
        <div className="grid grid-cols-6 gap-1">
          <Box className="col-span-2">col-span-2</Box>
          <Box className="col-span-4">col-span-4</Box>
        </div>
      </div>
    </Section>

    <Section id="ascii-drawings" title="ASCII drawings">
      <p>
        A <code>pre</code> keeps each glyph in its cell. Cell Lines draws the
        box glyphs, so the lines join across rows and columns:
      </p>
      <pre className="mb-1">
        {[
          "docs/sandbox/src/",
          "├── features/",
          "│   ├── page-picker/",
          "│   └── settings/",
          "├── layouts/",
          "│   ├── home/",
          "│   └── page/",
          "├── pages/",
          "│   └── home/",
          "│       └── index.tsx",
          "└── index.tsx",
        ].join("\n")}
      </pre>
      <p>In a figure, with a caption:</p>
      <figure>
        <pre>
          {[
            "           ┌─────────┐",
            "           │  glyph  │",
            "           └────┬────┘",
            "                │",
            "                ▼",
            "      ┌───────────────────┐",
            "      │   in Cell Lines?  │",
            "      └──┬─────────────┬──┘",
            "     yes │             │ no",
            "         ▼             ▼",
            "  ┌────────────┐ ┌───────────┐",
            "  │ Cell Lines │ │ text font │",
            "  └────────────┘ └───────────┘",
          ].join("\n")}
        </pre>
        <figcaption>Each glyph takes the first font that has it.</figcaption>
      </figure>
      <p>The single, double and mixed lines, and the shadow:</p>
      <pre className="m-0">
        {[
          "┌─┬┐  ╔═╦╗  ╓─╥╖  ╒═╤╕",
          "│ ││  ║ ║║  ║ ║║  │ ││",
          "├─┼┤  ╠═╬╣  ╟─╫╢  ╞═╪╡",
          "└─┴┘  ╚═╩╝  ╙─╨╜  ╘═╧╛",
          "┌───────────────────┐",
          "│  ╔═══╗ Some Text  │▒",
          "│  ╚═╦═╝ in the box │▒",
          "╞═╤══╩══╤═══════════╡▒",
          "│ ├──┬──┤           │▒",
          "│ └──┴──┘           │▒",
          "└───────────────────┘▒",
          " ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒",
        ].join("\n")}
      </pre>
    </Section>

    <Section id="media" title="Media">
      <p>
        The sandbox contains no image file, so the block glyphs draw one. A
        figure keeps 2 rows above and below, and 2 columns on each side:
      </p>
      <figure>
        <pre role="img" aria-label="Two green hills under a yellow sun">
          <span className="text-warning">
            {[
              "                         ▄▄▄",
              "                        █████",
              "                         ▀▀▀",
            ].join("\n")}
          </span>
          {"\n"}
          <span className="text-success">
            {[
              "        ▄▄",
              "     ▄▄████▄▄              ▄▄▄▄",
              "  ▄▄██████████▄▄       ▄▄████████▄▄",
              "▄████████████████▄▄▄▄██████████████▄",
            ].join("\n")}
          </span>
          {"\n"}
          <span className="text-tertiary">
            {[
              "▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓",
              "▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒",
              "░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░",
            ].join("\n")}
          </span>
        </pre>
        <figcaption>Hills at noon, 36 columns by 10 rows.</figcaption>
      </figure>
    </Section>

    <Section id="discussion" title="Discussion">
      <Principle
        title="It looks like a terminal"
        summary="The kit sits on a grid of cells. One cell is one glyph of the text font at 13.333px: `--asd14-unit-column` is 8px wide, and `--asd14-unit-row` is 16px high. Every space and size is a whole number of cells."
        path="/grid"
      />
      <Principle
        title="Two fonts"
        summary="One text font draws the UI, the prose, the headings and the code, at 13.333px on one row, or at 26.667px on two rows: JetBrains Mono, Fira Code or Monaspace Neon. Cell Lines, built from Gohu, draws the line, block and shape glyphs, on the pixels of the CSS lines."
        path="/type"
      />
      <Principle
        title="The Gruvbox palette, in a light and a dark scheme"
        summary="No transparencies or derivative colors: only colors from the Gruvbox palette."
        path="/callout"
      />
      <Principle
        title="Square corners and one shadow"
        summary="Border radius is 0 or 2px. One shadow, 8px right and 8px down, with no blur, as Turbo Pascal drew it. Dots of the shadow color fake its transparency, so the browser never blends two colors."
        path="/grid"
      />
      <Principle
        title="Borders sit inside their cells"
        summary="The borders take their pixels from the padding, so the box stays whole cells."
        path="/disclosure"
      />
      <Principle
        title="One behavior library"
        summary="Base UI is the one behavior library. The peer range of `react` and `react-dom` is `^19`."
        path="/button"
      />
      <Principle
        title="A tool checks the rules"
        summary="stylelint checks the grid: a space takes no unit, a font size is one of the font size tokens, a line height is one row, and no rule sets `letter-spacing`."
        path="/grid"
      />
    </Section>
  </>
)

export { HomePage }
