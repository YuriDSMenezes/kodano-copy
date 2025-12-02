"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { BarChart3, LineChart, AreaChart, PieChart, Check, TrendingUp, Radar, CircleDot } from "lucide-react"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select"
import { DataSourceSelector } from "./data-source-selector"
import { PresetSelector } from "./preset-selector"
import { cn } from "@/lib/utils"
import type {
  CustomChartType,
  CustomChartConfig,
  ChartQuery,
  DataSource,
  KPIStatus,
} from "@/types/dashboard"
import { DEFAULT_HEX_COLORS } from "@/lib/chartUtils"

const CHART_TYPES: Array<{
  type: CustomChartType
  label: string
  icon: React.ComponentType<{ className?: string }>
}> = [
  { type: "area-gradient", label: "Área - Gradiente", icon: AreaChart },
  { type: "bar-interactive", label: "Barra - Interativo", icon: BarChart3 },
  { type: "line-multiple", label: "Linha - Múltiplo", icon: LineChart },
  { type: "line-interactive", label: "Linha - Interativo", icon: LineChart },
  { type: "pie-label", label: "Pizza - Labels", icon: PieChart },
  { type: "radar-multiple", label: "Radar - Múltiplo", icon: Radar },
  { type: "radial-stacked", label: "Radial - Empilhado", icon: CircleDot },
  { type: "bar-advanced", label: "Barra - Avançado", icon: BarChart3 },
  { type: "kpi", label: "KPI", icon: TrendingUp },
]

type ChartBuilderFormData = {
  title: string
  type: CustomChartType
  dataSources: DataSource[]
  queries: ChartQuery[]
  colors: string[]
  status?: KPIStatus
  range?: string
}

type ChartBuilderDrawerProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (config: CustomChartConfig) => void
  editingConfig?: CustomChartConfig | null
}

function ChartTypeCard({
  icon: Icon,
  label,
  isSelected,
  onClick,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  isSelected: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "relative cursor-pointer p-4 rounded-lg border-2 transition-all hover:shadow-md",
        "flex flex-col items-center justify-center gap-2 min-h-[100px]",
        isSelected
          ? "border-[var(--dashboard-primary)] bg-[var(--dashboard-primary)]/5"
          : "border-[var(--dashboard-border)] hover:border-[var(--dashboard-primary)]/50"
      )}
    >
      {isSelected && (
        <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[var(--dashboard-primary)] flex items-center justify-center">
          <Check className="w-3 h-3 text-white" />
        </div>
      )}
      <div
        className={cn(
          "p-3 rounded-lg",
          isSelected
            ? "bg-[var(--dashboard-primary)]/10"
            : "bg-[var(--dashboard-bg-light)]"
        )}
      >
        <Icon
          className={cn(
            "w-6 h-6",
            isSelected
              ? "text-[var(--dashboard-primary)]"
              : "text-[var(--dashboard-text-secondary)]"
          )}
        />
      </div>
      <div className="text-center">
        <div
          className={cn(
            "text-sm font-medium",
            isSelected
              ? "text-[var(--dashboard-primary)]"
              : "text-[var(--dashboard-text-primary)]"
          )}
        >
          {label}
        </div>
      </div>
    </button>
  )
}

function ColorSelector({
  colors,
  selectedColors,
  onColorToggle,
}: {
  colors: string[]
  selectedColors: string[]
  onColorToggle: (color: string) => void
}) {
  return (
    <div className="space-y-4">
      <Label>Cores do Gráfico</Label>
      <div className="grid grid-cols-6 gap-2 mt-2">
        {colors.map((color, index) => {
          const isSelected = selectedColors.includes(color)
          return (
            <button
              key={index}
              type="button"
              onClick={() => onColorToggle(color)}
              className={cn(
                "w-10 h-10 rounded border-2 transition-all",
                isSelected
                  ? "border-[var(--dashboard-primary)] ring-2 ring-[var(--dashboard-primary)]/40 scale-110"
                  : "border-gray-300 hover:border-gray-400"
              )}
              style={{ backgroundColor: color }}
              aria-label={`Selecionar cor ${index + 1}`}
            />
          )
        })}
      </div>
      <p className="text-xs text-[var(--dashboard-text-secondary)] mt-2">
        Selecione uma ou mais cores para o gráfico
      </p>
    </div>
  )
}

export function ChartBuilderDrawer({
  open,
  onOpenChange,
  onSave,
  editingConfig,
}: ChartBuilderDrawerProps) {
  const [showForm, setShowForm] = React.useState(false)
  const [mode, setMode] = React.useState<"preset" | "custom">("custom")

  const form = useForm<ChartBuilderFormData>({
    defaultValues: editingConfig
      ? {
          title: editingConfig.title,
          type: editingConfig.type,
          dataSources: editingConfig.queries.map((q) => q.dataSource),
          queries: editingConfig.queries,
          colors: editingConfig.style?.colors || [],
          status: editingConfig.status || "within",
          range: editingConfig.range || "",
        }
      : {
          title: "",
          type: "bar",
          dataSources: [],
          queries: [],
          colors: [DEFAULT_HEX_COLORS[0]],
          status: "within",
          range: "",
        },
  })

  const { register, handleSubmit, watch, setValue, reset, formState } = form
  const { errors } = formState

  const watchedType = watch("type")
  const watchedDataSources = watch("dataSources")
  const watchedQueries = watch("queries")
  const watchedColors = watch("colors")
  const watchedStatus = watch("status")
  const isKPI = watchedType === "kpi"

  React.useEffect(() => {
    if (!open) {
      reset()
      setShowForm(false)
      setMode("custom")
    } else if (editingConfig) {
      reset({
        title: editingConfig.title,
        type: editingConfig.type,
        dataSources: editingConfig.queries.map((q) => q.dataSource),
        queries: editingConfig.queries,
        colors: editingConfig.style?.colors || [],
        status: editingConfig.status || "within",
        range: editingConfig.range || "",
      })
      setShowForm(true)
      setMode("custom")
    }
  }, [open, editingConfig, reset])

  const handleChartTypeSelect = (type: CustomChartType) => {
    setValue("type", type)
    setShowForm(true)
  }

  const handleColorToggle = (color: string) => {
    const newColors = watchedColors.includes(color)
      ? watchedColors.filter((c) => c !== color)
      : [...watchedColors, color]
    setValue("colors", newColors)
  }

  const handleSourcesChange = (sources: DataSource[]) => {
    setValue("dataSources", sources)
    const sourcesToUse = isKPI ? sources.slice(0, 1) : sources
    const newQueries: ChartQuery[] = sourcesToUse.map((source) => {
      const existing = watchedQueries.find((q) => q.dataSource === source)
      if (existing) {
        return existing
      }
      
      if (source.includes(".")) {
        const [cubeName, measureName] = source.split(".")
        return {
          name: measureName || source,
          dataSource: source,
          aggregation: "sum",
          measureName: source,
          cubeName,
        }
      }
      
      return {
        name: `query_${source}`,
        dataSource: source,
        aggregation: "sum",
      }
    })
    setValue("queries", newQueries)
  }

  const handleQueriesChange = (queries: ChartQuery[]) => {
    setValue("queries", queries)
  }

  const generateId = React.useCallback(() => {
    if (typeof crypto !== "undefined" && crypto.randomUUID) {
      return `chart_${crypto.randomUUID()}`
    }
    return `chart_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`
  }, [])

  const onSubmit = (data: ChartBuilderFormData) => {
    const now = new Date().toISOString()
    const config: CustomChartConfig = {
      id: editingConfig?.id || generateId(),
      title: data.title,
      type: data.type,
      queries: data.queries,
      style: isKPI ? undefined : {
        colors: data.colors,
      },
      layout: editingConfig?.layout || {
        x: 0,
        y: 0,
        w: 4,
        h: 4,
      },
      createdAt: editingConfig?.createdAt || now,
      updatedAt: now,
      ...(isKPI && {
        status: data.status || "within",
        range: data.range || "",
      }),
    }
    onSave(config)
    onOpenChange(false)
  }

  const handlePresetSelect = (config: CustomChartConfig) => {
    onSave(config)
    onOpenChange(false)
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-2xl overflow-y-auto p-4">
        <SheetTitle className="sr-only">
          {editingConfig ? "Editar Gráfico" : "Criar Novo Gráfico"}
        </SheetTitle>

        {!editingConfig && (
          <div className="mb-6 flex gap-2 border-b border-[var(--dashboard-border)]">
            <button
              type="button"
              onClick={() => setMode("preset")}
              className={cn(
                "px-4 py-2 text-sm font-medium border-b-2 transition-colors",
                mode === "preset"
                  ? "border-[var(--dashboard-primary)] text-[var(--dashboard-primary)]"
                  : "border-transparent text-[var(--dashboard-text-secondary)] hover:text-[var(--dashboard-text-primary)]"
              )}
            >
              Gráficos Pré-montados
            </button>
            <button
              type="button"
              onClick={() => setMode("custom")}
              className={cn(
                "px-4 py-2 text-sm font-medium border-b-2 transition-colors",
                mode === "custom"
                  ? "border-[var(--dashboard-primary)] text-[var(--dashboard-primary)]"
                  : "border-transparent text-[var(--dashboard-text-secondary)] hover:text-[var(--dashboard-text-primary)]"
              )}
            >
              Criar Customizado
            </button>
          </div>
        )}

        {mode === "preset" && !editingConfig ? (
          <PresetSelector onSelectPreset={handlePresetSelect} />
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-6">
            <div className="space-y-4">
              <Label>Selecione o tipo de gráfico</Label>
              <div className="grid grid-cols-4 gap-3">
                {CHART_TYPES.map((chart) => (
                  <ChartTypeCard
                    key={chart.type}
                    icon={chart.icon}
                    label={chart.label}
                    isSelected={watchedType === chart.type}
                    onClick={() => handleChartTypeSelect(chart.type)}
                  />
                ))}
              </div>
            </div>

          {showForm && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">
                  {isKPI ? "Título do KPI" : "Título do Gráfico"}
                </Label>
                <Input
                  id="title"
                  {...register("title", { required: "Título é obrigatório" })}
                  placeholder={isKPI ? "Ex: Transações Totais" : "Ex: Transações por Mês"}
                  className="mt-1"
                />
                {errors.title && (
                  <p className="text-xs text-red-500 mt-1">
                    {errors.title.message}
                  </p>
                )}
              </div>

              {isKPI && (
                <>
                  <div>
                    <Label htmlFor="status">Status</Label>
                    <Select
                      value={watchedStatus || "within"}
                      onValueChange={(value) => setValue("status", value as KPIStatus)}
                    >
                      <SelectTrigger className="mt-1">
                        {watchedStatus === "within" && "Dentro do Normal"}
                        {watchedStatus === "observe" && "Observar"}
                        {watchedStatus === "critical" && "Crítico"}
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="within">Dentro do Normal</SelectItem>
                        <SelectItem value="observe">Observar</SelectItem>
                        <SelectItem value="critical">Crítico</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="range">Range (opcional)</Label>
                    <Input
                      id="range"
                      {...register("range")}
                      placeholder="Ex: 200-410"
                      className="mt-1"
                    />
                  </div>
                </>
              )}

              <DataSourceSelector
                selectedSources={watchedDataSources}
                onSourcesChange={handleSourcesChange}
                queries={watchedQueries}
                onQueriesChange={handleQueriesChange}
              />

              {!isKPI && (
                <ColorSelector
                  colors={Array.from(DEFAULT_HEX_COLORS)}
                  selectedColors={watchedColors}
                  onColorToggle={handleColorToggle}
                />
              )}

              <Button type="submit" className="w-full">
                {isKPI ? "Salvar KPI" : "Salvar Gráfico"}
              </Button>
            </div>
          )}
          </form>
        )}
      </SheetContent>
    </Sheet>
  )
}

