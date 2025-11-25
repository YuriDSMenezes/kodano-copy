"use client"

import * as React from "react"
import { Responsive, WidthProvider, Layout } from "react-grid-layout"
import type { DashboardWidget } from "@/types/dashboard"
import { DraggableWidget } from "./draggable-widget"
import { convertToGridLayout } from "./helpers/layout-initializer"
import { useIsMobile } from "@/hooks/use-mobile"
import "react-grid-layout/css/styles.css"
import "react-resizable/css/styles.css"

const ResponsiveGridLayout = WidthProvider(Responsive)

type DraggableDashboardProps = {
  widgets: DashboardWidget[]
  onLayoutChange: (layout: Layout[], allLayouts: Record<string, Layout[]>) => void
  renderWidget: (widget: DashboardWidget) => React.ReactNode
  onRemoveWidget?: (id: string) => void
}

export function DraggableDashboard({
  widgets,
  onLayoutChange,
  renderWidget,
  onRemoveWidget,
}: DraggableDashboardProps) {
  const isMobile = useIsMobile()
  
  const layouts = React.useMemo(() => {
    const gridLayout = convertToGridLayout(widgets)
    
    return {
      lg: gridLayout,
      md: gridLayout.map((item) => ({
        ...item,
        w: Math.min(item.w, 6),
      })),
      sm: gridLayout.map((item) => ({
        ...item,
        w: 1,
        x: 0,
      })),
    }
  }, [widgets])

  return (
    <div className="w-full">
      <ResponsiveGridLayout
        className="layout"
        layouts={layouts}
        breakpoints={{ lg: 1200, md: 768, sm: 0 }}
        cols={{ lg: 12, md: 6, sm: 1 }}
        rowHeight={60}
        onLayoutChange={onLayoutChange}
        isDraggable={true}
        isResizable={!isMobile}
        draggableHandle=".cursor-move"
        margin={[24, 24]}
        containerPadding={[0, 0]}
      >
        {widgets.map((widget) => (
          <div key={widget.id} className="h-full">
            <DraggableWidget
              id={widget.id}
              onRemove={onRemoveWidget ? () => onRemoveWidget(widget.id) : undefined}
            >
              {renderWidget(widget)}
            </DraggableWidget>
          </div>
        ))}
      </ResponsiveGridLayout>
    </div>
  )
}

