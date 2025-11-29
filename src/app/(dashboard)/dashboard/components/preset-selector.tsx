"use client"

import * as React from "react"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { ChartPreset } from "@/types/data-source"
import type { CustomChartConfig } from "@/types/dashboard"
import { buildQueryFromPreset } from "@/lib/data-sources/query-builder"

type PresetSelectorProps = {
  onSelectPreset: (config: CustomChartConfig) => void
  className?: string
}

export function PresetSelector({ onSelectPreset, className }: PresetSelectorProps) {
  const [presets, setPresets] = React.useState<ChartPreset[]>([])
  const [isLoading, setIsLoading] = React.useState(false)

  React.useEffect(() => {
    async function loadPresets() {
      setIsLoading(true)
      try {
        const response = await fetch("/api/dashboard/presets")
        if (response.ok) {
          const data = await response.json()
          setPresets(data.presets || [])
        }
      } catch (error) {
        console.error("Error loading presets:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadPresets()
  }, [])

  const handlePresetSelect = async (preset: ChartPreset) => {
    try {
      const query = buildQueryFromPreset(preset)

      const response = await fetch("/api/data-sources/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      })

      if (!response.ok) {
        throw new Error("Failed to execute preset query")
      }

      const config: CustomChartConfig = {
        id: `preset_${preset.id}_${Date.now()}`,
        title: preset.title,
        type: preset.chartType,
        queries: [
          {
            name: preset.queryConfig.measures[0] || "query",
            dataSource: preset.queryConfig.measures[0] || "",
            cubeName: preset.queryConfig.cubeName,
            measureName: preset.queryConfig.measures[0],
            dimensionName: preset.queryConfig.dimensions?.[0] || preset.queryConfig.timeDimensions?.[0]?.dimension,
          },
        ],
        style: preset.style,
        layout: {
          x: 0,
          y: 0,
          w: preset.chartType === "kpi" ? 3 : 6,
          h: preset.chartType === "kpi" ? 2 : 4,
        },
      }

      onSelectPreset(config)
    } catch (error) {
      console.error("Error selecting preset:", error)
    }
  }

  if (isLoading) {
    return (
      <div className={cn("space-y-4", className)}>
        <Label className="text-sm font-semibold mb-2 block">
          Gráficos Pré-montados
        </Label>
        <div className="text-sm text-[var(--dashboard-text-secondary)]">
          Carregando gráficos...
        </div>
      </div>
    )
  }

  if (presets.length === 0) {
    return (
      <div className={cn("space-y-4", className)}>
        <Label className="text-sm font-semibold mb-2 block">
          Gráficos Pré-montados
        </Label>
        <div className="text-sm text-[var(--dashboard-text-secondary)]">
          Nenhum gráfico pré-montado disponível
        </div>
      </div>
    )
  }

  return (
    <div className={cn("space-y-4", className)}>
      <Label className="text-sm font-semibold mb-2 block">
        Gráficos Pré-montados
      </Label>
      <div className="space-y-2">
        {presets.map((preset) => (
          <div
            key={preset.id}
            className="p-4 rounded-lg border border-[var(--dashboard-border)] bg-[var(--dashboard-bg-light)] hover:border-[var(--dashboard-primary)] transition-colors"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className="text-sm font-medium text-[var(--dashboard-text-primary)] mb-1">
                  {preset.title}
                </h4>
                {preset.description && (
                  <p className="text-xs text-[var(--dashboard-text-secondary)]">
                    {preset.description}
                  </p>
                )}
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-xs px-2 py-1 rounded bg-[var(--dashboard-primary)]/10 text-[var(--dashboard-primary)]">
                    {preset.chartType}
                  </span>
                </div>
              </div>
              <Button
                size="sm"
                onClick={() => handlePresetSelect(preset)}
                className="ml-4"
              >
                Adicionar
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

