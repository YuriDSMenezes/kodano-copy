import type { ChartDataItem } from "./types"

export function processDonutData(
  chartData: ChartDataItem[],
  categories: string[]
): Array<{ name: string; value: number }> {
  return chartData.map((item) => {
    if (item.name && (item.value !== undefined || item[categories[0]] !== undefined)) {
      return {
        name: item.name,
        value: (item.value as number) || (item[categories[0]] as number) || 0,
      }
    }
    const value =
      (item.value as number) ||
      (Object.values(item).find((v) => typeof v === "number") as number) ||
      0
    return {
      name: item.name || String(value),
      value,
    }
  })
}

