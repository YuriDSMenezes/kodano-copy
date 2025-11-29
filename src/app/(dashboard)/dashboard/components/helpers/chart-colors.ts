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

const CSS_VAR_TO_HEX: Record<string, string> = {
  "var(--dashboard-primary)": "#00C8DC",
  "var(--dashboard-success)": "#10b981",
  "var(--dashboard-warning)": "#f59e0b",
  "var(--dashboard-error)": "#ef4444",
  "var(--dashboard-secondary)": "#245E60",
  "var(--dashboard-accent)": "#415A77",
}

export function convertCSSVariablesToHex(colors: string[]): string[] {
  return colors.map((color) => {
    if (CSS_VAR_TO_HEX[color]) {
      return CSS_VAR_TO_HEX[color]
    }
    
    if (color.startsWith("var(") && typeof window !== "undefined") {
      const varName = color.match(/var\(([^)]+)\)/)?.[1]
      if (varName) {
        const computedValue = getComputedStyle(document.documentElement)
          .getPropertyValue(varName)
          .trim()
        if (computedValue.startsWith("#")) {
          return computedValue
        }
      }
    }
    
    return color
  })
}

