"use client"

import * as React from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import type { DataSource, ChartQuery, AggregationType } from "@/types/dashboard"
import { cn } from "@/lib/utils"
import type { CubeCloudCube } from "@/lib/cube-cloud"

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
  const [cubeCloudCubes, setCubeCloudCubes] = React.useState<CubeCloudCube[]>([])
  const [isLoadingCubes, setIsLoadingCubes] = React.useState(false)

  React.useEffect(() => {
    if (!USE_CUBE_CLOUD) return

    async function loadCubes() {
      setIsLoadingCubes(true)
      try {
        const response = await fetch("/api/cube-cloud/meta")
        if (response.ok) {
          const meta = await response.json()
          setCubeCloudCubes(meta.cubes || [])
        }
      } catch (error) {
        console.error("Error loading Cube Cloud cubes:", error)
      } finally {
        setIsLoadingCubes(false)
      }
    }

    loadCubes()
  }, [])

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
    if (query?.measureName && cubeCloudCubes.length > 0) {
      for (const cube of cubeCloudCubes) {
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
              cubeCloudCubes.map((cube) => (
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

