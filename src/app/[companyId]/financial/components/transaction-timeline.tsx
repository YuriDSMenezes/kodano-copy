"use client"

import * as React from "react"
import { CheckCircle2, Clock, XCircle, AlertCircle, RefreshCw, Ban } from "lucide-react"
import { formatDateTime } from "@/lib/transaction-utils"
import type { TimelineEvent } from "@/types/transaction"
import { cn } from "@/lib/utils"

interface TransactionTimelineProps {
  events: TimelineEvent[]
}

function getEventIcon(type: TimelineEvent["type"]) {
  switch (type) {
    case "created":
      return Clock
    case "authorized":
      return CheckCircle2
    case "captured":
      return CheckCircle2
    case "settled":
      return CheckCircle2
    case "refunded":
      return RefreshCw
    case "chargeback":
      return AlertCircle
    case "cancelled":
      return Ban
    default:
      return Clock
  }
}

function getEventColor(type: TimelineEvent["type"]) {
  switch (type) {
    case "created":
      return "bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-200"
    case "authorized":
      return "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-200"
    case "captured":
      return "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-200"
    case "settled":
      return "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-200"
    case "refunded":
      return "bg-orange-100 text-orange-600 dark:bg-orange-900 dark:text-orange-200"
    case "chargeback":
      return "bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-200"
    case "cancelled":
      return "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
    default:
      return "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
  }
}

function getEventLabel(type: TimelineEvent["type"]) {
  const labels: Record<TimelineEvent["type"], string> = {
    created: "Criada",
    authorized: "Autorizada",
    captured: "Capturada",
    settled: "Liquidada",
    refunded: "Estornada",
    chargeback: "Chargeback",
    cancelled: "Cancelada",
  }
  return labels[type] || type
}

function getOriginLabel(origin: TimelineEvent["origin"]) {
  const labels: Record<TimelineEvent["origin"], string> = {
    api: "API",
    dashboard: "Painel",
    acquirer: "Adquirente",
    risk_engine: "Motor de Risco",
  }
  return labels[origin] || origin
}

export function TransactionTimeline({ events }: TransactionTimelineProps) {
  const sortedEvents = React.useMemo(() => {
    return [...events].sort(
      (a, b) => a.dateTime.getTime() - b.dateTime.getTime()
    )
  }, [events])

  return (
    <div className="space-y-4">
      {sortedEvents.map((event, index) => {
        const Icon = getEventIcon(event.type)
        const isLast = index === sortedEvents.length - 1

        return (
          <div key={event.id} className="flex items-start gap-3">
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "rounded-full p-1.5",
                  getEventColor(event.type)
                )}
              >
                <Icon className="h-4 w-4" />
              </div>
              {!isLast && (
                <div className="w-0.5 h-8 bg-border mt-1" />
              )}
            </div>
            <div className="flex-1 pb-4">
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm font-medium text-foreground">
                  {getEventLabel(event.type)}
                </p>
                <span className="text-xs text-muted-foreground">
                  {formatDateTime(event.dateTime)}
                </span>
              </div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs text-muted-foreground">
                  Origem: {getOriginLabel(event.origin)}
                </span>
              </div>
              {event.metadata?.message && (
                <p className="text-xs text-muted-foreground">
                  {event.metadata.message}
                </p>
              )}
              {event.metadata?.responseCode && (
                <p className="text-xs text-muted-foreground font-mono">
                  Código: {event.metadata.responseCode}
                </p>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

