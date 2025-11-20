"use client"

import { cn } from "@/lib/utils"

type BreakdownItem = {
  label: string
  value: number
  color: string
}

type BreakdownBarsProps = {
  items: BreakdownItem[]
  total: number
  className?: string
}

export function BreakdownBars({
  items,
  total,
  className,
}: BreakdownBarsProps) {
  return (
    <div className={cn("space-y-2", className)}>
      {items.map((item, index) => {
        const percentage = (item.value / total) * 100

        return (
          <div key={index} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#415A77] font-medium">{item.label}</span>
              <span className="text-[#25313F] font-semibold">
                ${item.value.toLocaleString()}
              </span>
            </div>
            <div className="h-2 bg-[#F5F7F8] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${percentage}%`,
                  backgroundColor: item.color,
                }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}

