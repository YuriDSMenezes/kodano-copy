"use client"

import * as React from "react"
import { Calendar } from "@/components/ui/calendar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CalendarClock, AlertCircle } from "lucide-react"
import { useLiquidationCalendar } from "../hooks/use-liquidation-calendar"
import { DayDetailsSheet } from "./day-details-sheet"
import { formatCurrency } from "@/lib/settlement-utils"
import { cn } from "@/lib/utils"
import { startOfWeek, endOfWeek, startOfMonth, endOfMonth, isSameDay, addDays, subDays, format, eachDayOfInterval } from "date-fns"
import { ptBR } from "date-fns/locale"

export function LiquidationCalendar() {
  const {
    selectedDate,
    setSelectedDate,
    viewMode,
    setViewMode,
    getDayData,
    hasLiquidation,
    isBankHoliday,
  } = useLiquidationCalendar()

  const [currentDate, setCurrentDate] = React.useState<Date>(new Date())
  const [selectedDayData, setSelectedDayData] = React.useState<ReturnType<typeof getDayData> | null>(null)
  const [isSheetOpen, setIsSheetOpen] = React.useState(false)

  // Calcular range de datas baseado no modo de visualização
  const weekRange = React.useMemo(() => {
    const start = startOfWeek(currentDate, { weekStartsOn: 1 }) // Segunda-feira
    const end = endOfWeek(currentDate, { weekStartsOn: 1 }) // Domingo
    return { start, end }
  }, [currentDate])

  const weekDays = React.useMemo(() => {
    return eachDayOfInterval(weekRange)
  }, [weekRange])

  const handleDateSelect = (date: Date | undefined) => {
    if (!date) return

    setSelectedDate(date)
    const dayData = getDayData(date)
    setSelectedDayData(dayData)
    setIsSheetOpen(true)
  }

  const handlePrevious = () => {
    if (viewMode === "week") {
      setCurrentDate(subDays(currentDate, 7))
    } else {
      const newDate = new Date(currentDate)
      newDate.setMonth(newDate.getMonth() - 1)
      setCurrentDate(newDate)
    }
  }

  const handleNext = () => {
    if (viewMode === "week") {
      setCurrentDate(addDays(currentDate, 7))
    } else {
      const newDate = new Date(currentDate)
      newDate.setMonth(newDate.getMonth() + 1)
      setCurrentDate(newDate)
    }
  }

  const handleToday = () => {
    setCurrentDate(new Date())
  }

  // Customizar renderização do dia
  const modifiers = {
    hasLiquidation: (date: Date) => hasLiquidation(date),
    isHoliday: (date: Date) => isBankHoliday(date),
  }

  const modifiersClassNames = {
    hasLiquidation: "relative",
    isHoliday: "bg-orange-100 dark:bg-orange-900/30",
  }

  // Componente customizado para o botão do dia
  const CustomDayButton = React.useCallback(
    ({ day, ...props }: any) => {
      const dayData = getDayData(day.date)
      const hasLiq = dayData.hasLiquidation
      const isHoliday = dayData.isHoliday
      const isToday = isSameDay(day.date, new Date())
      const isSelected = selectedDate && isSameDay(day.date, selectedDate)

      return (
        <button
          {...props}
          className={cn(
            "relative flex flex-col items-center justify-center w-full h-full min-h-[80px] p-2 rounded-md",
            "hover:bg-muted transition-colors",
            isToday && "bg-accent",
            isHoliday && "bg-orange-100 dark:bg-orange-900/30",
            isSelected && "ring-2 ring-[#00C8DC]",
            !hasLiq && !isHoliday && "opacity-50"
          )}
        >
          {/* Número do dia */}
          <span
            className={cn(
              "text-sm font-medium mb-1",
              isToday && "font-bold",
              isHoliday && "text-orange-800 dark:text-orange-200"
            )}
          >
            {day.date.getDate()}
          </span>

          {/* Conteúdo do dia */}
          {hasLiq ? (
            <div className="flex flex-col items-center gap-0.5 w-full">
              {/* Valor bruto */}
              <span className="text-xs font-semibold text-foreground leading-tight">
                {formatCurrency(dayData.grossValue)}
              </span>
              {/* Valor líquido */}
              <span className="text-[10px] font-medium text-[#10b981] leading-tight">
                {formatCurrency(dayData.netValue)}
              </span>
              {/* Badge de transações */}
              <Badge
                variant="secondary"
                className="text-[9px] h-4 px-1.5 mt-0.5 bg-[#00C8DC]/10 text-[#00C8DC] border-[#00C8DC]/30"
              >
                {dayData.transactionCount}
              </Badge>
            </div>
          ) : isHoliday ? (
            <div className="flex items-center gap-1 mt-1">
              <AlertCircle className="h-3 w-3 text-orange-600 dark:text-orange-400" />
              <span className="text-[9px] text-orange-600 dark:text-orange-400 font-medium">
                Feriado
              </span>
            </div>
          ) : (
            <span className="text-[10px] text-muted-foreground">-</span>
          )}
        </button>
      )
    },
    [getDayData, hasLiquidation, isBankHoliday, selectedDate]
  )

  // Renderizar dia da semana
  const renderWeekDay = (date: Date) => {
    const dayData = getDayData(date)
    const hasLiq = dayData.hasLiquidation
    const isHoliday = dayData.isHoliday
    const isToday = isSameDay(date, new Date())
    const isSelected = selectedDate && isSameDay(date, selectedDate)
    const dayName = format(date, "EEE", { locale: ptBR })
    const dayNumber = date.getDate()

    return (
      <div
        key={date.toISOString()}
        className={cn(
          "flex flex-col items-center p-4 rounded-lg border transition-colors cursor-pointer",
          "hover:bg-muted",
          isToday && "bg-accent",
          isHoliday && "bg-orange-100 dark:bg-orange-900/30",
          isSelected && "ring-2 ring-[#00C8DC]",
          !hasLiq && !isHoliday && "opacity-50"
        )}
        onClick={() => handleDateSelect(date)}
      >
        {/* Nome do dia */}
        <span className="text-xs font-medium text-muted-foreground mb-1 uppercase">
          {dayName}
        </span>
        {/* Número do dia */}
        <span
          className={cn(
            "text-lg font-semibold mb-2",
            isToday && "font-bold",
            isHoliday && "text-orange-800 dark:text-orange-200"
          )}
        >
          {dayNumber}
        </span>

        {/* Conteúdo do dia */}
        {hasLiq ? (
          <div className="flex flex-col items-center gap-1 w-full">
            {/* Valor bruto */}
            <span className="text-sm font-semibold text-foreground">
              {formatCurrency(dayData.grossValue)}
            </span>
            {/* Valor líquido */}
            <span className="text-xs font-medium text-[#10b981]">
              {formatCurrency(dayData.netValue)}
            </span>
            {/* Badge de transações */}
            <Badge
              variant="secondary"
              className="text-xs h-5 px-2 mt-1 bg-[#00C8DC]/10 text-[#00C8DC] border-[#00C8DC]/30"
            >
              {dayData.transactionCount} transações
            </Badge>
          </div>
        ) : isHoliday ? (
          <div className="flex flex-col items-center gap-1 mt-2">
            <AlertCircle className="h-4 w-4 text-orange-600 dark:text-orange-400" />
            <span className="text-xs text-orange-600 dark:text-orange-400 font-medium">
              Feriado
            </span>
          </div>
        ) : (
          <span className="text-xs text-muted-foreground">Sem liquidação</span>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Header com controles */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <CalendarClock className="h-5 w-5 text-[#00C8DC]" />
            <h2 className="text-xl font-semibold text-foreground">
              Calendário de Liquidação
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {/* Toggle Mensal/Semanal */}
            <div className="flex items-center gap-1 rounded-lg border border-border p-1">
              <Button
                variant={viewMode === "month" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("month")}
                className={cn(
                  "h-8 px-3",
                  viewMode === "month" && "bg-[#00C8DC] text-white hover:bg-[#00B5C7]"
                )}
              >
                Mensal
              </Button>
              <Button
                variant={viewMode === "week" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("week")}
                className={cn(
                  "h-8 px-3",
                  viewMode === "week" && "bg-[#00C8DC] text-white hover:bg-[#00B5C7]"
                )}
              >
                Semanal
              </Button>
            </div>

            {/* Navegação */}
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="icon"
                onClick={handlePrevious}
                className="h-8 w-8"
              >
                ←
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleToday}
                className="h-8 px-3"
              >
                Hoje
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={handleNext}
                className="h-8 w-8"
              >
                →
              </Button>
            </div>
          </div>
        </div>

        {/* Mostrar período atual */}
        <div className="mt-4 text-sm text-muted-foreground">
          {viewMode === "week" ? (
            <span>
              {format(weekRange.start, "dd 'de' MMMM", { locale: ptBR })} -{" "}
              {format(weekRange.end, "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
            </span>
          ) : (
            <span>
              {format(currentDate, "MMMM 'de' yyyy", { locale: ptBR })}
            </span>
          )}
        </div>
      </Card>

      {/* Calendário ou Visualização Semanal */}
      <Card className="p-6">
        {viewMode === "week" ? (
          <div className="grid grid-cols-7 gap-2">
            {weekDays.map(renderWeekDay)}
          </div>
        ) : (
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={handleDateSelect}
            month={currentDate}
            onMonthChange={setCurrentDate}
            modifiers={modifiers}
            modifiersClassNames={modifiersClassNames}
            className="w-full"
            components={{
              DayButton: CustomDayButton,
            }}
          />
        )}
      </Card>

      {/* Legenda */}
      <Card className="p-4">
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-[#00C8DC]/10 border border-[#00C8DC]/30" />
            <span className="text-muted-foreground">Com liquidação</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-orange-100 dark:bg-orange-900/30" />
            <span className="text-muted-foreground">Feriado bancário</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded opacity-50" />
            <span className="text-muted-foreground">Sem liquidação</span>
          </div>
        </div>
      </Card>

      {/* Sheet de detalhes */}
      {selectedDayData && (
        <DayDetailsSheet
          dayData={selectedDayData}
          isOpen={isSheetOpen}
          onClose={() => setIsSheetOpen(false)}
        />
      )}
    </div>
  )
}

