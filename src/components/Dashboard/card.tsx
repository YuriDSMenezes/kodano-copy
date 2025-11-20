import * as React from "react"
import { MoreVertical } from "lucide-react"
import { cn } from "@/lib/utils"

type DashboardCardProps = {
  title: string
  icon?: React.ReactNode
  children: React.ReactNode
  className?: string
  headerActions?: React.ReactNode
}

export function DashboardCard({
  title,
  icon,
  children,
  className,
  headerActions,
}: DashboardCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl bg-card border border-(--dashboard-border) p-6 shadow-sm h-full flex flex-col",
        className
      )}
    >
      <div className="flex items-center justify-between mb-4 flex-shrink-0">
        <div className="flex items-center gap-2">
          {icon && (
            <span className="text-(--dashboard-text-secondary)">{icon}</span>
          )}
          <h3 className="text-sm font-semibold text-(--dashboard-text-primary)">
            {title}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          {headerActions}
          <button className="p-1 hover:bg-(--dashboard-bg-light) rounded-md transition-colors">
            <MoreVertical className="w-4 h-4 text-(--dashboard-text-secondary)" />
          </button>
        </div>
      </div>
      <div className="flex-1 min-h-0">
        {children}
      </div>
    </div>
  )
}

