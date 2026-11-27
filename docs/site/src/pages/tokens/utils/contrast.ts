type Rgb = readonly [number, number, number]

const parseColor = (color: string): Rgb | undefined => {
  const hex = /^#([\da-f]{3}|[\da-f]{6})$/i.exec(color.trim())?.[1]

  if (hex !== undefined) {
    const full =
      hex.length === 3 ? hex.replaceAll(/./g, digit => digit + digit) : hex

    return [0, 2, 4].map(start =>
      Number.parseInt(full.slice(start, start + 2), 16)
    ) as unknown as Rgb
  }

  const channels = /^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i.exec(color.trim())

  return channels === null
    ? undefined
    : (channels.slice(1, 4).map(Number) as unknown as Rgb)
}

// The WCAG 2 relative luminance of a color
const findLuminance = ([red, green, blue]: Rgb): number => {
  const [r, g, b] = [red, green, blue].map(channel => {
    const level = channel / 255

    return level <= 0.03928 ? level / 12.92 : ((level + 0.055) / 1.055) ** 2.4
  }) as unknown as Rgb

  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/**
 * Find the WCAG 2 contrast ratio of two colors, from 1 to 21. It reads `#rgb`,
 * `#rrggbb` and `rgb(…)`, and ignores alpha.
 *
 * @example
 * findContrastRatio("#000000", "#ffffff")
 * // => 21
 * findContrastRatio("red", "#ffffff")
 * // => undefined
 */
const findContrastRatio = (
  foreground: string,
  background: string
): number | undefined => {
  const fg = parseColor(foreground)
  const bg = parseColor(background)

  if (fg === undefined || bg === undefined) return undefined

  const [lighter, darker] = [findLuminance(fg), findLuminance(bg)].sort(
    (a, b) => b - a
  ) as [number, number]

  return (lighter + 0.05) / (darker + 0.05)
}

export { findContrastRatio }
