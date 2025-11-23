export function normalizeColors(colors?: string[]): string[] {
  if (!colors || colors.length === 0) {
    return []
  }
  return colors.map((color) => {
    if (color.startsWith("var(") || color.startsWith("#")) {
      return color
    }
    if (color.startsWith("--")) {
      return `var(${color})`
    }
    return color
  })
}

