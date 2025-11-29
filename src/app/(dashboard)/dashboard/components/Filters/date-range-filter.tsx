"use client"

import * as React from "react"
import { Calendar, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type DateRangeFilterProps = {
  startDate: string
  endDate: string
  onDateChange?: (start: string, end: string) => void
  className?: string
}

export function DateRangeFilter({
  startDate,
  endDate,
  onDateChange,
  className,
}: DateRangeFilterProps) {
  const [isOpen, setIsOpen] = React.useState(false)

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
  }

  return (
    <div className={cn("relative", className)}>
      <Button
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        className="border-[var(--dashboard-border)] text-[var(--dashboard-text-primary)] hover:bg-[var(--dashboard-bg-light)]"
      >
        <Calendar className="w-4 h-4 mr-2" />
        <span className="text-sm">
          {formatDate(startDate)} - {formatDate(endDate)}
        </span>
        <ChevronDown className="w-4 h-4 ml-2" />
      </Button>
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div
            className="absolute z-20 mt-2 p-4 rounded-lg border shadow-lg"
            style={{
              backgroundColor: "var(--card)",
              borderColor: "var(--dashboard-border)",
            }}
          >
            <div className="space-y-3">
              <div>
                <label className="text-xs text-[var(--dashboard-text-secondary)] mb-1 block">
                  Data inicial
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => onDateChange?.(e.target.value, endDate)}
                  className="w-full px-3 py-2 rounded-md border text-sm"
                  style={{
                    borderColor: "var(--dashboard-border)",
                    backgroundColor: "var(--card)",
                    color: "var(--dashboard-text-primary)",
                  }}
                />
              </div>
              <div>
                <label className="text-xs text-[var(--dashboard-text-secondary)] mb-1 block">
                  Data final
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => onDateChange?.(startDate, e.target.value)}
                  className="w-full px-3 py-2 rounded-md border text-sm"
                  style={{
                    borderColor: "var(--dashboard-border)",
                    backgroundColor: "var(--card)",
                    color: "var(--dashboard-text-primary)",
                  }}
                />
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

