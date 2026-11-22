import { Example } from "@self/features/example/index.tsx"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import type { FC } from "react"
import { META } from "./meta.ts"

const ProsePage: FC = () => (
  <>
    <PageHeader title={META.title}>
      <InlineCode text="The global styles draw the elements of prose on the grid: headings, emphasis, lists, the horizontal rule and the figure. A list marker is one glyph and a space. The rule is one row of `─`, which Cell Lines draws." />
    </PageHeader>
    <Example
      title="Headings and emphasis"
      description="The `h2` takes a row of `─` under it, the `h3` none. `em` and `i` take an underline."
      code={`
<h2>A plain h2</h2>
<p>
  The kit loads no italic face, so <em>emphasis</em> takes an underline.
</p>
<h3>A plain h3</h3>
`}>
      <h2>A plain h2</h2>
      <p>
        The kit loads no italic face, so <em>emphasis</em> takes an underline,
        as <i>man</i> shows italic in a terminal.
      </p>
      <h3>A plain h3</h3>
      <p>The h3 stays bold, with no rule.</p>
    </Example>
    <Example
      title="Lists"
      description="The marker is one glyph and a space."
      code={`
<ul>
  <li>
    The marker is one glyph and a space
    <ul>
      <li>A nested list starts under the text of its parent</li>
    </ul>
  </li>
</ul>
<ol>
  <li>
    CSS counters draw the count
    <ol>
      <li>A nested count joins the counts of its parents</li>
    </ol>
  </li>
</ol>
`}>
      <div className="grid grid-cols-2 gap-2">
        <ul>
          <li>
            The marker is one glyph and a space
            <ul>
              <li>
                A nested list starts under the text of its parent
                <ul>
                  <li>The third level</li>
                </ul>
              </li>
              <li>The second item</li>
            </ul>
          </li>
          <li>The second item</li>
        </ul>
        <ol>
          <li>
            CSS counters draw the count
            <ol>
              <li>
                A nested count joins the counts of its parents
                <ol>
                  <li>The third level</li>
                </ol>
              </li>
              <li>The second item</li>
            </ol>
          </li>
          <li>The second item</li>
        </ol>
      </div>
    </Example>
    <Example
      title="Rule"
      description="The rule takes one row, with one row above and one below."
      code={`
<p>The rule takes one row, with one row above and one below.</p>
<hr />
<p>Cell Lines draws it with <code>─</code> glyphs.</p>
`}>
      <p>The rule takes one row, with one row above and one below.</p>
      <hr />
      <p>
        Cell Lines draws it with <code>─</code> glyphs, so it joins the box
        glyphs.
      </p>
    </Example>
    <Example
      title="Figure"
      description="A figure keeps two rows above and below, and two columns on each side."
      code={`
<figure>
  <pre>{"┌──────┬──────┐\\n│ unit │ size │\\n└──────┴──────┘"}</pre>
  <figcaption>Two rows above and below, two columns on each side.</figcaption>
</figure>
`}>
      <figure>
        <pre>{"┌──────┬──────┐\n│ unit │ size │\n└──────┴──────┘"}</pre>
        <figcaption>
          Two rows above and below, two columns on each side.
        </figcaption>
      </figure>
    </Example>
  </>
)

export { ProsePage }
