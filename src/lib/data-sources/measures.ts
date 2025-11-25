import { cache } from "react"
import { getDataSourceAdapter } from "@/config/data-source"
import type { Measure } from "@/types/data-source"

export const getMeasures = cache(async (cubeName: string): Promise<Measure[]> => {
  const adapter = getDataSourceAdapter()
  return adapter.getMeasures(cubeName)
})

export const getMeasureByName = cache(async (
  cubeName: string,
  measureName: string
): Promise<Measure | null> => {
  const adapter = getDataSourceAdapter()
  return adapter.getMeasureByName(cubeName, measureName)
})

