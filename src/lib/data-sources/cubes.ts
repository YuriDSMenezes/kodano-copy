import { cache } from "react"
import { getDataSourceAdapter } from "@/config/data-source"
import type { Cube } from "@/types/data-source"

export const getCubes = cache(async (): Promise<Cube[]> => {
  const adapter = getDataSourceAdapter()
  const cubes = await adapter.getCubes()
  return cubes
})

export const getCubeByName = cache(async (name: string): Promise<Cube | null> => {
  const adapter = getDataSourceAdapter()
  return adapter.getCubeByName(name)
})

