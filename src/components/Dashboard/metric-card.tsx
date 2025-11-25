import * as React from "react"
import { DashboardCard } from "./card"
import { cn } from "@/lib/utils"

type MetricCardProps = {
  title: string
  value: string | number
  change?: {
    value: string | number
    isPositive: boolean
  }
  icon?: React.ReactNode
  children?: React.ReactNode
  className?: string
}

export function MetricCard({
  title,
  value,
  change,
  icon,
  children,
  className,
}: MetricCardProps) {
  return (
    <DashboardCard title={title} icon={icon} className={className}>
      <div className="flex flex-col h-full">
        <div className="flex-shrink-0">
          <div className="text-3xl font-bold text-[var(--dashboard-text-primary)] mb-1">
            {value}
          </div>
          {change && (
            <div
              className={cn(
                "text-sm font-medium flex items-center gap-1",
                change.isPositive
                  ? "text-[var(--dashboard-success)]"
                  : "text-[var(--dashboard-error)]"
              )}
            >
              <span>{change.isPositive ? "↑" : "↓"}</span>
              <span>{change.value}</span>
            </div>
          )}
        </div>
        <div className="flex-1 min-h-0">
          {children}
        </div>
      </div>
    </DashboardCard>
  )
}

