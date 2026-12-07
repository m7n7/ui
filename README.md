[![Release](https://github.com/asd-xiv/gruvbox-react/actions/workflows/release.yml/badge.svg?branch=main)](https://github.com/asd-xiv/gruvbox-react/actions/workflows/release.yml)
[![npm version](https://img.shields.io/npm/v/@asd14/ui.svg)](https://www.npmjs.com/package/@asd14/ui)

# @asd14/ui

> :computer: Terminal inspired, keyboard first, React UI kit, on a grid of
> 8×16px cells :sparkles:

- :art: Five themes, eg. [Gruvbox][intro_gruv], each with a dark and a light
  scheme
- :zap: [Postcss][intro_postcss] is all you need

[intro_gruv]: https://github.com/morhetz/gruvbox
[intro_postcss]: https://github.com/postcss/postcss

## Table of contents

<!-- vim-markdown-toc GFM -->

- [Design Principles](#design-principles)
- [Installation](#installation)
  - [Peer dependencies](#peer-dependencies)
- [Usage](#usage)
- [Changelog](#changelog)
- [License](#license)

<!-- vim-markdown-toc -->

## Design Principles

- **Terminal-inspired**: Clean, high-contrast design with consistent spacing and
  typography
- **No derivative colors**: Only colors from the theme's palette. The one
  transparency is the shadow's, half opaque

## Installation

```sh
npm install @asd14/ui
```

### Peer dependencies

This package requires and assumes you already installed:

```json
  "peerDependencies": {
    "@base-ui/react": "^1.9.0",
    "react": "^19",
    "react-dom": "^19",
  },
```

## Usage

```css
/* src/index.css */
@import "@asd14/ui";
```

```tsx
// src/index.tsx
import {
  Button,
  Callout,
  MoonIcon,
  SunIcon,
  ThemeProvider,
  useTheme,
} from "@asd14/ui"

const MyComponent = () => {
  const [{ isDarkMode }, { setColorScheme }] = useTheme()

  return (
    <div>
      <h1>Terminal UI</h1>

      <Button
        onClick={() => setColorScheme(isDarkMode ? "light" : "dark")}
        variant="outline">
        {isDarkMode ? <SunIcon /> : <MoonIcon />}
        Toggle Theme
      </Button>

      <Callout variant="tip">
        This uses the theme's colors and terminal-style design
      </Callout>
    </div>
  )
}

const App = () => (
  <ThemeProvider>
    <MyComponent />
  </ThemeProvider>
)
```

`<ThemeProvider>` holds the theme, the color scheme and the fonts, and keeps
them in localStorage. `useTheme` reads and sets them, in the shape of
`useState`. `defaultTheme` sets the theme until the user picks one, `"gruvbox"`
by default. The theme sets the palette, and the color scheme picks its dark or
light tokens.

There are three fonts: `codeFont` for the code and the whole UI, `bodyFont` for
the prose and `headingFont` for the headings. The last two use the code font
when unset.

The library styles apply only inside `<ThemeProvider>`. The rest of the page,
and other apps on it, keep their own styles. Mark an element with
`data-asd14-boundary` to stop the library styles there, eg. the element another
app mounts into.

## Changelog

See the [releases section](https://github.com/asd-xiv/gruvbox-react/releases)
for details.

## License

Apache-2.0
