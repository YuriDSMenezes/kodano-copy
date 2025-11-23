import type { CustomChartConfig } from "@/types/dashboard"

export function extractCategories(config: CustomChartConfig): string[] {
  if (!config.queries || config.queries.length === 0) {
    return []
  }
  return config.queries.map((q) => q.name).filter(Boolean)
}

