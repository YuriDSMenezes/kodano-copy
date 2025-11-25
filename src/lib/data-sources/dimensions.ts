import { cache } from "react"
import { getDataSourceAdapter } from "@/config/data-source"
import type { Dimension, TimeDimension } from "@/types/data-source"

export const getDimensions = cache(async (cubeName: string): Promise<Dimension[]> => {
  const adapter = getDataSourceAdapter()
  return adapter.getDimensions(cubeName)
})

export const getTimeDimensions = cache(async (cubeName: string): Promise<TimeDimension[]> => {
  const dimensions = await getDimensions(cubeName)
  return dimensions.filter(
    (dim) =>
      dim.type === "time" ||
      dim.name.includes("date") ||
      dim.name.includes("Date") ||
      dim.name.includes("created_at") ||
      dim.name.includes("time")
  ) as TimeDimension[]
})

export const getDimensionByName = cache(async (
  cubeName: string,
  dimensionName: string
): Promise<Dimension | null> => {
  const adapter = getDataSourceAdapter()
  return adapter.getDimensionByName(cubeName, dimensionName)
})

