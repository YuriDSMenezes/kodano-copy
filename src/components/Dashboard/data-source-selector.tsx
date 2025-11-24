"use client"

import * as React from "react"
import { useQuery } from "@tanstack/react-query"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import type { DataSource, ChartQuery, AggregationType } from "@/types/dashboard"
import { cn } from "@/lib/utils"
import type { Cube, Measure } from "@/types/data-source"

const USE_CUBE_CLOUD = process.env.NEXT_PUBLIC_USE_CUBE_CLOUD === "true"

const AGGREGATION_LABELS: Record<AggregationType, string> = {
  sum: "Soma",
  avg: "Média",
  count: "Contagem",
  min: "Mínimo",
  max: "Máximo",
}

type DataSourceSelectorProps = {
  selectedSources: DataSource[]
  onSourcesChange: (sources: DataSource[]) => void
  queries: ChartQuery[]
  onQueriesChange: (queries: ChartQuery[]) => void
  className?: string
}

export function DataSourceSelector({
  selectedSources,
  onSourcesChange,
  queries,
  onQueriesChange,
  className,
}: DataSourceSelectorProps) {
  // Usar React Query para cache no cliente
  const { data: cubes = [], isLoading: isLoadingCubes, isFetching } = useQuery<Cube[]>({
    queryKey: ["cubes"],
    queryFn: async () => {
      console.log("[REACT QUERY] Fetching cubes from API (cache MISS)")
      const response = await fetch("/api/data-sources/cubes")
      if (!response.ok) {
        throw new Error("Failed to fetch cubes")
      }
      const data = await response.json()
      const cubesData = data.cubes || []
      console.log(`[REACT QUERY] Received ${cubesData.length} cubes`)
      return cubesData
    },
    enabled: USE_CUBE_CLOUD,
    staleTime: 5 * 60 * 1000, // Cache por 5 minutos
    gcTime: 10 * 60 * 1000, // Manter em cache por 10 minutos
  })

  // Log quando usar cache
  React.useEffect(() => {
    if (!isFetching && cubes.length > 0) {
      console.log(`[REACT QUERY] Using cached cubes (${cubes.length} cubes)`)
    }
  }, [isFetching, cubes.length])

  const handleSourceToggle = (source: DataSource, measureName?: string, cubeName?: string) => {
    if (selectedSources.includes(source)) {
      onSourcesChange(selectedSources.filter((s) => s !== source))
      onQueriesChange(queries.filter((q) => q.dataSource !== source))
    } else {
      onSourcesChange([...selectedSources, source])
      onQueriesChange([
        ...queries,
        {
          name: measureName || `query_${source}`,
          dataSource: source,
          aggregation: "sum",
          measureName,
          cubeName,
        },
      ])
    }
  }

  const updateQuery = (index: number, updates: Partial<ChartQuery>) => {
    const newQueries = [...queries]
    newQueries[index] = { ...newQueries[index], ...updates }
    onQueriesChange(newQueries)
  }

  const getSourceLabel = (source: DataSource, query?: ChartQuery): string => {
    if (query?.measureName && cubes.length > 0) {
      for (const cube of cubes) {
        const measure = cube.measures.find((m) => m.name === query.measureName)
        if (measure) {
          return measure.shortTitle || measure.title
        }
      }
    }
    
    return source
  }

  return (
    <div className={cn("space-y-4", className)}>
        {USE_CUBE_CLOUD && (
          <div className="space-y-2">
            <Label className="text-xs text-[var(--dashboard-text-secondary)] mb-2 block">
              Fontes de Dados do Cube Cloud
            </Label>
            {isLoadingCubes ? (
              <div className="text-sm text-[var(--dashboard-text-secondary)]">
                Carregando cubos...
              </div>
            ) : (
              cubes.map((cube) => (
                <div key={cube.name} className="space-y-2 pl-4 border-l-2 border-[var(--dashboard-border)]">
                  <div className="text-sm font-medium text-[var(--dashboard-text-primary)]">
                    {cube.title}
                  </div>
                  <div className="space-y-1 pl-2">
                    {cube.measures.map((measure) => {
                      const measureId = `${cube.name}.${measure.name}`
                      const isSelected = selectedSources.includes(measureId)
                      
                      return (
                        <div key={measure.name} className="flex items-center space-x-2">
                          <Checkbox
                            id={measureId}
                            checked={isSelected}
                            onCheckedChange={() => handleSourceToggle(measureId, measure.name, cube.name)}
                          />
                          <Label
                            htmlFor={measureId}
                            className="text-sm font-normal cursor-pointer"
                          >
                            {measure.shortTitle || measure.title}
                          </Label>
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

      {queries.length > 0 && (
        <div>
          <Label className="text-sm font-semibold mb-2 block">
            Configuração de Queries
          </Label>
          <div className="space-y-3">
            {queries.map((query, index) => (
              <div
                key={index}
                className="p-3 rounded-lg border border-[var(--dashboard-border)] bg-[var(--dashboard-bg-light)]"
              >
                <div className="space-y-2">
                  <div>
                    <Label className="text-xs text-[var(--dashboard-text-secondary)]">
                      Query: {query.name}
                    </Label>
                    <div className="text-sm font-medium text-[var(--dashboard-text-primary)]">
                      {getSourceLabel(query.dataSource, query)}
                    </div>
                  </div>
                  <div>
                    <Label className="text-xs text-[var(--dashboard-text-secondary)] mb-1 block">
                      Agregação
                    </Label>
                    <select
                      value={query.aggregation || "sum"}
                      onChange={(e) =>
                        updateQuery(index, {
                          aggregation: e.target.value as AggregationType,
                        })
                      }
                      className="w-full px-2 py-1 text-sm rounded border border-[var(--dashboard-border)] bg-background"
                    >
                      {(Object.keys(AGGREGATION_LABELS) as AggregationType[]).map(
                        (agg) => (
                          <option key={agg} value={agg}>
                            {AGGREGATION_LABELS[agg]}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

