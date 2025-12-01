"use client"

import * as React from "react"
import { Card, CardContent } from "@/components/ui/card"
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
    colors: "bg-[#00C8DC]/10 text-[#00C8DC] border-[#00C8DC]/30"
  },
  dispute_closed: { 
    label: "Contestação",
    icon: <CheckCircle2 className="h-3 w-3" />,
    colors: "bg-[#10b981]/10 text-[#10b981] border-[#10b981]/30"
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
    <Card className={cn(
      "h-full overflow-hidden border border-border/50",
      "bg-gradient-to-br from-background via-background to-muted/30",
      className
    )}>
      <CardContent className="p-6 space-y-5">
        <div className="relative">
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-[#00C8DC]/5 rounded-full blur-2xl" />
          
          <div className="relative flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="p-2 rounded-xl bg-gradient-to-br from-[#00C8DC] to-[#00A3B5] shadow-lg shadow-[#00C8DC]/20">
                  <CalendarClock className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    Próximas Liquidações
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Próximos {daysToLiquidate} dias
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Amount Display */}
          <div className="mt-4 p-4 rounded-2xl bg-gradient-to-r from-[#00303B] to-[#245E60] relative overflow-hidden">
            {/* Decorative circles */}
            <div className="absolute -right-4 -top-4 w-20 h-20 rounded-full border border-white/10" />
            <div className="absolute -right-8 -bottom-8 w-28 h-28 rounded-full border border-white/5" />
            
            <div className="relative z-10">
              <p className="text-xs text-white/60 mb-1 uppercase tracking-wider">
                Total a receber
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-white tracking-tight">
                  {formatCurrency(totalAmount)}
                </span>
              </div>
              <div className="flex items-center gap-1 mt-2">
                <ArrowUpRight className="h-3.5 w-3.5 text-[#00C8DC]" />
                <span className="text-xs text-[#00C8DC] font-medium">
                  +12.5% vs. mês anterior
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline Items */}
        <div className="space-y-1">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
            Programadas
          </p>
          {items.map((item, index) => {
            const config = typeConfig[item.type]
            return (
              <div 
                key={item.id} 
                className={cn(
                  "group flex items-center gap-4 p-3 rounded-xl",
                  "hover:bg-muted/50 transition-all duration-200 cursor-pointer",
                  "border border-transparent hover:border-border/50"
                )}
              >
                {/* Timeline indicator */}
                <div className="flex flex-col items-center">
                  <div className={cn(
                    "w-2.5 h-2.5 rounded-full ring-4 ring-background",
                    "bg-gradient-to-br from-[#00C8DC] to-[#00A3B5]"
                  )} />
                  {index < items.length - 1 && (
                    <div className="w-0.5 h-8 bg-border/50 mt-1" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground">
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
                    <span className="text-base font-semibold text-[#10b981]">
                      +{formatCurrency(item.amount)}
                    </span>
                    <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* CTA Button */}
        <Button
          onClick={onAccessCalendar}
          className={cn(
            "w-full h-11 font-medium",
            "bg-gradient-to-r from-[#00C8DC] to-[#00A3B5]",
            "hover:from-[#00B5C7] hover:to-[#0090A0]",
            "text-white shadow-lg shadow-[#00C8DC]/20",
            "transition-all duration-300 hover:shadow-xl hover:shadow-[#00C8DC]/30"
          )}
        >
          <CalendarClock className="h-4 w-4 mr-2" />
          Ver calendário completo
        </Button>
      </CardContent>
    </Card>
  )
}

