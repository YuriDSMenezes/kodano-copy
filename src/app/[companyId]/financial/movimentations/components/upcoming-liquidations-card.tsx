"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { CalendarClock, ArrowUpRight, Clock, CheckCircle2, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

type LiquidationType = "warranty_expiration" | "dispute_closed"

interface LiquidationItem {
  id: string
  date: string
  type: LiquidationType
  amount: number
}

interface UpcomingLiquidationsCardProps {
  totalAmount?: number
  daysToLiquidate?: number
  items?: LiquidationItem[]
  onAccessCalendar?: () => void
  className?: string
}

const defaultItems: LiquidationItem[] = [
  { id: "1", date: "14/10/2025", type: "warranty_expiration", amount: 450.00 },
  { id: "2", date: "16/10/2025", type: "dispute_closed", amount: 450.00 },
  { id: "3", date: "25/10/2025", type: "warranty_expiration", amount: 450.00 },
]

const typeConfig: Record<LiquidationType, { 
  label: string
  icon: React.ReactNode
  colors: string
}> = {
  warranty_expiration: { 
    label: "Garantia",
    icon: <Clock className="h-3 w-3" />,
    colors: "bg-[var(--financial-gray-100)] text-[var(--financial-gray-700)] border-[var(--financial-gray-200)]"
  },
  dispute_closed: { 
    label: "Contestação",
    icon: <CheckCircle2 className="h-3 w-3" />,
    colors: "bg-[var(--color-financial-success-light)] text-[var(--color-financial-success-text)] border-[var(--color-financial-success-primary)]/30"
  },
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}

export function UpcomingLiquidationsCard({
  totalAmount = 28920.40,
  daysToLiquidate = 14,
  items = defaultItems,
  onAccessCalendar,
  className,
}: UpcomingLiquidationsCardProps) {
  return (
    <div className={cn(
      "bg-white rounded-xl p-6 border border-[var(--financial-gray-200)]",
      className
    )}>
      <div className="flex items-start justify-between mb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <CalendarClock className="h-5 w-5 text-[var(--financial-gray-600)]" />
            <h3 className="text-lg font-semibold text-[var(--financial-gray-900)]">
              Próximas Liquidações
            </h3>
          </div>
          <p className="text-xs text-[var(--financial-gray-500)]">
            Próximos {daysToLiquidate} dias
          </p>
        </div>
      </div>

      <div className="mb-5">
        <div className="bg-[var(--financial-gray-50)] rounded-lg p-4">
          <p className="text-xs text-[var(--financial-gray-500)] mb-1 uppercase tracking-wider">
            Total a receber
          </p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-[var(--financial-gray-900)] tracking-tight">
              {formatCurrency(totalAmount)}
            </span>
          </div>
          <div className="flex items-center gap-1 mt-2">
            <ArrowUpRight className="h-3.5 w-3.5 text-[var(--color-financial-success-primary)]" />
            <span className="text-xs text-[var(--color-financial-success-primary)] font-medium">
              +12.5% vs. mês anterior
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-1 mb-5">
        <p className="text-xs font-medium text-[var(--financial-gray-500)] uppercase tracking-wider mb-3">
          Programadas
        </p>
        {items.map((item, index) => {
          const config = typeConfig[item.type]
          return (
            <div 
              key={item.id} 
              className={cn(
                "group flex items-center gap-4 p-3 rounded-lg",
                "hover:bg-[var(--financial-hover-bg)] transition-all duration-200 cursor-pointer",
                "border border-[var(--financial-gray-200)]"
              )}
            >
              <div className="flex flex-col items-center">
                <div className="w-2.5 h-2.5 rounded-full bg-[var(--financial-gray-400)]" />
                {index < items.length - 1 && (
                  <div className="w-0.5 h-8 bg-[var(--financial-gray-200)] mt-1" />
                )}
              </div>

              <div className="flex-1 flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-[var(--financial-gray-900)]">
                      {item.date}
                    </span>
                    <div className={cn(
                      "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border",
                      config.colors
                    )}>
                      {config.icon}
                      {config.label}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-base font-semibold text-[var(--color-financial-success-primary)]">
                    +{formatCurrency(item.amount)}
                  </span>
                  <ChevronRight className="h-4 w-4 text-[var(--financial-gray-400)] opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <Button
        onClick={onAccessCalendar}
        variant="outline"
        className="w-full h-11 font-medium"
      >
        <CalendarClock className="h-4 w-4 mr-2" />
        Ver calendário completo
      </Button>
    </div>
  )
}

