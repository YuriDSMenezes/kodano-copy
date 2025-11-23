"use client"

import * as React from "react"
import { CheckCircle2, Eye, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

type KPIStatus = "within" | "observe" | "critical"

type KPICardProps = {
  title: string
  value: string | number
  status: KPIStatus
  range?: string
  className?: string
}

const statusConfig: Record<
  KPIStatus,
  {
    bgColor: string
    textColor: string
    icon: React.ComponentType<{ className?: string }>
  }
> = {
  within: {
    bgColor: "bg-emerald-100 dark:bg-emerald-400/10",
    textColor: "text-emerald-800 dark:text-emerald-500",
    icon: CheckCircle2,
  },
  observe: {
    bgColor: "bg-yellow-100 dark:bg-yellow-400/10",
    textColor: "text-yellow-800 dark:text-yellow-500",
    icon: Eye,
  },
  critical: {
    bgColor: "bg-red-100 dark:bg-red-400/10",
    textColor: "text-red-800 dark:text-red-500",
    icon: AlertCircle,
  },
}

export function KPICard({
  title,
  value,
  status,
  range,
  className,
}: KPICardProps) {
  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <div
      className={cn(
        "rounded-xl bg-card border border-(--dashboard-border) p-6 shadow-sm",
        className
      )}
    >
      <dt className="text-sm font-medium text-(--dashboard-text-secondary)">
        {title}
      </dt>
      <dd className="mt-2 text-3xl font-semibold text-(--dashboard-text-primary)">
        {value}
      </dd>
      {range && (
        <dd
          className={cn(
            "mt-4 inline-flex items-center gap-x-1.5 rounded-md px-2 py-1.5 text-xs font-medium",
            config.bgColor,
            config.textColor
          )}
        >
          <Icon className="w-4 h-4 shrink-0" aria-hidden={true} />
          {status}: {range}
        </dd>
      )}
    </div>
  )
}

