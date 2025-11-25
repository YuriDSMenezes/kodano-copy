export type ColorUtility = "bg" | "stroke" | "fill" | "text"

export const chartColors = {
  blue: {
    bg: "bg-blue-500",
    stroke: "stroke-blue-500",
    fill: "fill-blue-500",
    text: "text-blue-500",
  },
  emerald: {
    bg: "bg-emerald-500",
    stroke: "stroke-emerald-500",
    fill: "fill-emerald-500",
    text: "text-emerald-500",
  },
  violet: {
    bg: "bg-violet-500",
    stroke: "stroke-violet-500",
    fill: "fill-violet-500",
    text: "text-violet-500",
  },
  amber: {
    bg: "bg-amber-500",
    stroke: "stroke-amber-500",
    fill: "fill-amber-500",
    text: "text-amber-500",
  },
  gray: {
    bg: "bg-gray-500",
    stroke: "stroke-gray-500",
    fill: "fill-gray-500",
    text: "text-gray-500",
  },
  cyan: {
    bg: "bg-cyan-500",
    stroke: "stroke-cyan-500",
    fill: "fill-cyan-500",
    text: "text-cyan-500",
  },
  pink: {
    bg: "bg-pink-500",
    stroke: "stroke-pink-500",
    fill: "fill-pink-500",
    text: "text-pink-500",
  },
  lime: {
    bg: "bg-lime-500",
    stroke: "stroke-lime-500",
    fill: "fill-lime-500",
    text: "text-lime-500",
  },
  fuchsia: {
    bg: "bg-fuchsia-500",
    stroke: "stroke-fuchsia-500",
    fill: "fill-fuchsia-500",
    text: "text-fuchsia-500",
  },
} as const satisfies {
  [color: string]: {
    [key in ColorUtility]: string
  }
}

export type AvailableChartColorsKeys = keyof typeof chartColors

export const AvailableChartColors: AvailableChartColorsKeys[] = Object.keys(
  chartColors,
) as Array<AvailableChartColorsKeys>

export const constructCategoryColors = (
  categories: string[],
  colors: AvailableChartColorsKeys[],
): Map<string, AvailableChartColorsKeys> => {
  const categoryColors = new Map<string, AvailableChartColorsKeys>()
  categories.forEach((category, index) => {
    categoryColors.set(category, colors[index % colors.length])
  })
  return categoryColors
}

export const getColorClassName = (
  color: AvailableChartColorsKeys,
  type: ColorUtility,
): string => {
  const fallbackColor = {
    bg: "bg-gray-500",
    stroke: "stroke-gray-500",
    fill: "fill-gray-500",
    text: "text-gray-500",
  }
  return chartColors[color]?.[type] ?? fallbackColor[type]
}

export const getYAxisDomain = (
  autoMinValue: boolean,
  minValue: number | undefined,
  maxValue: number | undefined,
) => {
  const minDomain = autoMinValue ? "auto" : minValue ?? 0
  const maxDomain = maxValue ?? "auto"
  return [minDomain, maxDomain]
}

export function hasOnlyOneValueForKey(
  array: any[],
  keyToCheck: string,
): boolean {
  const val: any[] = []

  for (const obj of array) {
    if (Object.prototype.hasOwnProperty.call(obj, keyToCheck)) {
      val.push(obj[keyToCheck])
      if (val.length > 1) {
        return false
      }
    }
  }

  return true
}

const TAILWIND_COLOR_TO_HEX: Record<string, string> = {
  "blue-500": "#3b82f6",
  "emerald-500": "#10b981",
  "violet-500": "#8b5cf6",
  "amber-500": "#f59e0b",
  "gray-500": "#6b7280",
  "cyan-500": "#06b6d4",
  "pink-500": "#ec4899",
  "lime-500": "#84cc16",
  "fuchsia-500": "#d946ef",
}

export const DEFAULT_HEX_COLORS: readonly string[] = AvailableChartColors.map((colorKey) => {
  const bgClass = chartColors[colorKey].bg // ex: "bg-blue-500"
  const colorName = bgClass.replace("bg-", "") // ex: "blue-500"
  return TAILWIND_COLOR_TO_HEX[colorName] || "#6b7280" // fallback para gray
}) as readonly string[]

export function getTremorColorNames(hexColors: string[]): string[] {
  const hexToTremorName: Record<string, string> = {
    "#3b82f6": "blue",
    "#10b981": "emerald",
    "#8b5cf6": "violet",
    "#f59e0b": "amber",
    "#6b7280": "gray",
    "#06b6d4": "cyan",
    "#ec4899": "pink",
    "#84cc16": "lime",
    "#d946ef": "fuchsia",
  }
  
  return hexColors.map((hex) => hexToTremorName[hex] || hex)
}

export function getDefaultHexColors(): string[] {
  return Array.from(DEFAULT_HEX_COLORS)
}