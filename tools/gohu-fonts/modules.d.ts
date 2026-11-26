// Types for the parts of opentype.js and wawoff2 that the build uses. Neither
// package ships its own.

// The ESM build of opentype.js. Its `main` build has no named exports in Node
declare module "opentype.js/dist/opentype.mjs" {
  class Path {
    moveTo(x: number, y: number): void
    lineTo(x: number, y: number): void
    close(): void
  }

  class Glyph {
    constructor(fields: {
      name: string
      unicode?: number
      advanceWidth: number
      path: Path
    })
    unicode: number | undefined
    advanceWidth: number
    getMetrics(): { yMin: number; yMax: number }
  }

  class Font {
    constructor(fields: {
      familyName: string
      styleName: string
      weightClass: number
      unitsPerEm: number
      ascender: number
      descender: number
      license: string
      licenseURL: string
      glyphs: Glyph[]
      tables: { os2: { usWinAscent: number; usWinDescent: number } }
    })
    unitsPerEm: number
    ascender: number
    descender: number
    glyphs: { length: number; get(index: number): Glyph }
    toArrayBuffer(): ArrayBuffer
  }

  export { Font, Glyph, Path }
}

declare module "wawoff2" {
  const wawoff2: {
    /**
     * Compress a TrueType or OpenType font into WOFF2. The result is a view
     * into the WebAssembly memory of wawoff2, which its next call overwrites
     */
    compress: (sfnt: Uint8Array) => Promise<Uint8Array>
  }

  export default wawoff2
}
