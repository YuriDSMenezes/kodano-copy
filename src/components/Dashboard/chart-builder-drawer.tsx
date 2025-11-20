"use client"

import * as React from "react"
import { useForm, Controller } from "react-hook-form"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectTrigger, SelectContent, SelectItem } from "@/components/ui/select"
import { DataSourceSelector } from "./data-source-selector"
import { DynamicChart } from "./dynamic-chart"
import type {
  CustomChartType,
  CustomChartConfig,
  ChartQuery,
  DataSource,
} from "@/types/dashboard"

const CHART_TYPE_LABELS: Record<CustomChartType, string> = {
  bar: "Barra",
  line: "Linha",
  area: "Área",
  donut: "Rosca",
}

const DEFAULT_COLORS = [
  "var(--dashboard-primary)",
  "var(--dashboard-success)",
  "var(--dashboard-warning)",
  "var(--dashboard-error)",
  "#8B5CF6",
  "#EC4899",
]

type ChartBuilderFormData = {
  title: string
  type: CustomChartType
  dataSources: DataSource[]
  queries: ChartQuery[]
  colors: string[]
}

type ChartBuilderDrawerProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (config: CustomChartConfig) => void
  editingConfig?: CustomChartConfig | null
}

export function ChartBuilderDrawer({
  open,
  onOpenChange,
  onSave,
  editingConfig,
}: ChartBuilderDrawerProps) {
  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    reset,
  } = useForm<ChartBuilderFormData>({
    defaultValues: editingConfig
      ? {
          title: editingConfig.title,
          type: editingConfig.type,
          dataSources: editingConfig.queries.map((q) => q.dataSource),
          queries: editingConfig.queries,
          colors: editingConfig.style.colors,
        }
      : {
          title: "",
          type: "bar",
          dataSources: [],
          queries: [],
          colors: [DEFAULT_COLORS[0]],
        },
  })

  const watchedType = watch("type")
  const watchedDataSources = watch("dataSources")
  const watchedQueries = watch("queries")
  const watchedColors = watch("colors")

  React.useEffect(() => {
    if (!open) {
      reset()
    } else if (editingConfig) {
      reset({
        title: editingConfig.title,
        type: editingConfig.type,
        dataSources: editingConfig.queries.map((q) => q.dataSource),
        queries: editingConfig.queries,
        colors: editingConfig.style.colors,
      })
    }
  }, [open, editingConfig, reset])

  const onSubmit = (data: ChartBuilderFormData) => {
    const config: CustomChartConfig = {
      id: editingConfig?.id || `chart_${Date.now()}`,
      title: data.title,
      type: data.type,
      queries: data.queries,
      style: {
        colors: data.colors,
      },
      layout: editingConfig?.layout || {
        x: 0,
        y: 0,
        w: 4,
        h: 4,
      },
      createdAt: editingConfig?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    onSave(config)
    onOpenChange(false)
  }

  const handleSourcesChange = (sources: DataSource[]) => {
    setValue("dataSources", sources)
    const newQueries: ChartQuery[] = sources.map((source) => {
      const existing = watchedQueries.find((q) => q.dataSource === source)
      return (
        existing || {
          name: `query_${source}`,
          dataSource: source,
          aggregation: "sum",
        }
      )
    })
    setValue("queries", newQueries)
  }

  const handleQueriesChange = (queries: ChartQuery[]) => {
    setValue("queries", queries)
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-2xl overflow-y-auto">
        <SheetHeader>
          <SheetTitle>
            {editingConfig ? "Editar Gráfico" : "Criar Novo Gráfico"}
          </SheetTitle>
          <SheetDescription>
            Configure seu gráfico customizado escolhendo o tipo, fonte de dados e
            estilo.
          </SheetDescription>
        </SheetHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-6">
          <div>
            <Label htmlFor="title">Título do Gráfico</Label>
            <Input
              id="title"
              {...register("title", { required: "Título é obrigatório" })}
              placeholder="Ex: Transações por Mês"
              className="mt-1"
            />
          </div>

          <div>
            <Label>Tipo de Gráfico</Label>
            <Controller
              name="type"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="mt-1">
                    {CHART_TYPE_LABELS[field.value]}
                  </SelectTrigger>
                  <SelectContent>
                    {(Object.keys(CHART_TYPE_LABELS) as CustomChartType[]).map(
                      (type) => (
                        <SelectItem key={type} value={type}>
                          {CHART_TYPE_LABELS[type]}
                        </SelectItem>
                      )
                    )}
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          <DataSourceSelector
            selectedSources={watchedDataSources}
            onSourcesChange={handleSourcesChange}
            queries={watchedQueries}
            onQueriesChange={handleQueriesChange}
          />

          <div>
            <Label>Cores do Gráfico</Label>
            <div className="grid grid-cols-6 gap-2 mt-2">
              {DEFAULT_COLORS.map((color, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => {
                    const newColors = [...watchedColors]
                    if (newColors.includes(color)) {
                      setValue(
                        "colors",
                        newColors.filter((c) => c !== color)
                      )
                    } else {
                      setValue("colors", [...newColors, color])
                    }
                  }}
                  className={`w-10 h-10 rounded border-2 ${
                    watchedColors.includes(color)
                      ? "border-[var(--dashboard-primary)] ring-2 ring-offset-2"
                      : "border-gray-300"
                  }`}
                  style={{ backgroundColor: color }}
                  aria-label={`Selecionar cor ${index + 1}`}
                />
              ))}
            </div>
            <p className="text-xs text-[var(--dashboard-text-secondary)] mt-2">
              Selecione uma ou mais cores para o gráfico
            </p>
          </div>

          {watchedQueries.length > 0 && (
            <div>
              <Label>Preview</Label>
              <div className="mt-2 p-4 border border-[var(--dashboard-border)] rounded-lg bg-[var(--dashboard-bg-light)]">
                <DynamicChart
                  config={{
                    id: "preview",
                    title: watchedType || "bar",
                    type: watchedType,
                    queries: watchedQueries,
                    style: { colors: watchedColors },
                    layout: { x: 0, y: 0, w: 4, h: 4 },
                  }}
                  height={200}
                />
              </div>
            </div>
          )}

          <SheetFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={watchedQueries.length === 0}>
              {editingConfig ? "Salvar Alterações" : "Criar Gráfico"}
            </Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  )
}

