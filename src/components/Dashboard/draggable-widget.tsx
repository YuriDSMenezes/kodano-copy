"use client"

import * as React from "react"
import { GripVertical, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type DraggableWidgetProps = {
  id: string
  children: React.ReactNode
  onRemove?: () => void
  className?: string
}

export function DraggableWidget({
  id,
  children,
  onRemove,
  className,
}: DraggableWidgetProps) {
  return (
    <div
      className={cn(
        "relative group h-full",
        className
      )}
      data-grid-id={id}
    >
      {/* Drag Handle */}
      <div className="absolute top-2 left-2 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="cursor-move p-1 rounded bg-background/80 hover:bg-background border border-(--dashboard-border) shadow-sm">
          <GripVertical className="w-4 h-4 text-(--dashboard-text-secondary)" />
        </div>
      </div>

      {/* Remove Button */}
      {onRemove && (
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 z-20 opacity-0 group-hover:opacity-100 transition-opacity bg-background/80 hover:bg-background"
          onClick={onRemove}
          aria-label="Remover widget"
        >
          <X className="w-4 h-4" />
        </Button>
      )}

      {/* Widget Content */}
      <div className="h-full">{children}</div>
    </div>
  )
}

