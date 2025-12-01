"use client"

import { Title } from "@/components/Title"
import { LiquidationCalendar } from "./components/liquidation-calendar"

export default function CalendarPage() {
  return (
    <div>
      <Title
        title="Calendário de Liquidação"
        subtitle="Visualize as liquidações programadas por data"
      />
      <LiquidationCalendar />
    </div>
  )
}

