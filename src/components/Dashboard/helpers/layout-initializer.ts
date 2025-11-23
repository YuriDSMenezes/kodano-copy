import type { DashboardWidget, WidgetLayout } from "@/types/dashboard"

const DEFAULT_WIDGET_SIZE: WidgetLayout = {
  x: 0,
  y: 0,
  w: 6,
  h: 4,
}

const KPI_WIDGET_SIZE: WidgetLayout = {
  x: 0,
  y: 0,
  w: 3,
  h: 2,
}

export function initializeWidgetLayout(
  widget: DashboardWidget,
  index: number,
  existingLayout?: WidgetLayout
): WidgetLayout {
  // Se já tem layout, usar ele
  if (existingLayout) {
    return existingLayout
  }

  // Se widget tem config com layout, usar layout do config
  if (widget.config?.layout) {
    return widget.config.layout
  }

  // Para KPIs, usar tamanho menor
  if (widget.config?.type === "kpi") {
    return {
      ...KPI_WIDGET_SIZE,
      x: (index % 4) * 3,
      y: Math.floor(index / 4) * 2,
    }
  }

  // Para widgets padrão e outros, calcular posição baseada no índice
  const colsPerRow = 2 // 2 widgets por linha (cada um ocupa 6 colunas de 12)
  return {
    ...DEFAULT_WIDGET_SIZE,
    x: (index % colsPerRow) * 6,
    y: Math.floor(index / colsPerRow) * 4,
  }
}

export function convertToGridLayout(
  widgets: DashboardWidget[]
): Array<{ i: string; x: number; y: number; w: number; h: number; minW?: number; minH?: number; maxW?: number; maxH?: number }> {
  return widgets.map((widget) => {
    const layout = widget.layout || initializeWidgetLayout(widget, 0)
    return {
      i: widget.id,
      x: layout.x,
      y: layout.y,
      w: layout.w,
      h: layout.h,
      minW: layout.minW || 3,
      minH: layout.minH || 2,
      maxW: layout.maxW,
      maxH: layout.maxH,
    }
  })
}

export function calculateNextPosition(
  existingWidgets: DashboardWidget[],
  newWidgetWidth: number = 6,
  newWidgetHeight: number = 4
): { x: number; y: number } {
  if (existingWidgets.length === 0) {
    return { x: 0, y: 0 }
  }

  // Encontrar a posição Y mais baixa
  let maxY = -1
  existingWidgets.forEach((widget) => {
    const layout = widget.layout || widget.config?.layout
    if (layout) {
      const bottomY = layout.y + layout.h
      if (bottomY > maxY) {
        maxY = bottomY
      }
    }
  })

  // Encontrar espaço disponível na linha mais baixa
  const cols = 12
  const bottomRowWidgets = existingWidgets.filter((widget) => {
    const layout = widget.layout || widget.config?.layout
    return layout && layout.y + layout.h === maxY + 1
  })

  // Calcular espaço ocupado na linha mais baixa
  const occupiedRanges: Array<{ start: number; end: number }> = []
  bottomRowWidgets.forEach((widget) => {
    const layout = widget.layout || widget.config?.layout
    if (layout) {
      occupiedRanges.push({ start: layout.x, end: layout.x + layout.w })
    }
  })

  // Encontrar primeira posição disponível que caiba o novo widget
  for (let x = 0; x <= cols - newWidgetWidth; x++) {
    const canFit = !occupiedRanges.some(
      (range) => !(x + newWidgetWidth <= range.start || x >= range.end)
    )
    if (canFit) {
      return { x, y: maxY + 1 }
    }
  }

  // Se não couber na linha atual, colocar na próxima linha
  return { x: 0, y: maxY + 1 }
}

