"use client"

import * as React from "react"
import { DashboardCard } from "../card"
import { Calendar } from "lucide-react"
import type { LiquidationSchedule } from "@/mock/dashboard"

type LiquidationCalendarWidgetProps = {
  schedule: LiquidationSchedule[]
}

export function LiquidationCalendarWidget({
  schedule,
}: LiquidationCalendarWidgetProps) {
  const currentDate = new Date()
  const currentMonth = currentDate.getMonth()
  const currentYear = currentDate.getFullYear()

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay()
  }

  const daysInMonth = getDaysInMonth(currentYear, currentMonth)
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth)

  const getScheduleForDate = (day: number) => {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
    return schedule.find((s) => s.date === dateStr)
  }

  const weekDays = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"]

  return (
    <DashboardCard title="Próximas Liquidações" icon={<Calendar className="w-4 h-4" />}>
      <div className="space-y-4">
        <div className="text-sm font-semibold text-[var(--dashboard-text-primary)] mb-2">
          {new Date(currentYear, currentMonth).toLocaleDateString("pt-BR", {
            month: "long",
            year: "numeric",
          })}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {weekDays.map((day) => (
            <div
              key={day}
              className="text-xs font-medium text-center text-[var(--dashboard-text-secondary)] py-1"
            >
              {day}
            </div>
          ))}
          {Array.from({ length: firstDay }).map((_, index) => (
            <div key={`empty-${index}`} />
          ))}
          {Array.from({ length: daysInMonth }).map((_, index) => {
            const day = index + 1
            const scheduleItem = getScheduleForDate(day)
            const isToday = day === currentDate.getDate()

            return (
              <div
                key={day}
                className={`aspect-square flex flex-col items-center justify-center rounded-md text-xs ${
                  isToday
                    ? "bg-[var(--dashboard-primary)] text-white font-semibold"
                    : scheduleItem
                      ? "bg-[var(--dashboard-bg-light)] text-[var(--dashboard-text-primary)]"
                      : "text-[var(--dashboard-text-secondary)]"
                }`}
              >
                <span>{day}</span>
                {scheduleItem && (
                  <span className="text-[10px] mt-0.5">
                    R${(scheduleItem.amount / 1000).toFixed(0)}k
                  </span>
                )}
              </div>
            )
          })}
        </div>
        <div className="flex flex-wrap gap-4 text-xs">
          {schedule.slice(0, 3).map((item) => (
            <div key={item.date} className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: "var(--dashboard-primary)" }}
              />
              <span className="text-[var(--dashboard-text-secondary)]">
                {new Date(item.date).toLocaleDateString("pt-BR", {
                  day: "2-digit",
                  month: "short",
                })}
                : R$ {item.amount.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </DashboardCard>
  )
}

