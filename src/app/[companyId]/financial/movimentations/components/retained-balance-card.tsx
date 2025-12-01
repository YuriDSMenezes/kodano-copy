"use client"

import * as React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Shield, TrendingDown, AlertCircle, Lock, Info } from "lucide-react"
import { cn } from "@/lib/utils"

interface RetainedItem {
  label: string
  percentage: number
  value: number
  icon: React.ReactNode
  gradient: string
}

interface RetainedBalanceCardProps {
  totalRetained?: number
  retainedPercentage?: number
  items?: RetainedItem[]
  className?: string
}

const defaultItems: RetainedItem[] = [
  { 
    label: "Garantia", 
    percentage: 15, 
    value: 12950.30, 
    icon: <Shield className="h-4 w-4" />,
    gradient: "from-[#00C8DC] to-[#00A3B5]"
  },
  { 
    label: "Disputa", 
    percentage: 8, 
    value: 8060.50, 
    icon: <AlertCircle className="h-4 w-4" />,
    gradient: "from-[#F59E0B] to-[#D97706]"
  },
  { 
    label: "Política", 
    percentage: 2, 
    value: 2710.20, 
    icon: <Lock className="h-4 w-4" />,
    gradient: "from-[#245E60] to-[#1A4547]"
  },
]

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}

export function RetainedBalanceCard({
  totalRetained = 89000.00,
  retainedPercentage = 25,
  items = defaultItems,
  className,
}: RetainedBalanceCardProps) {
  const totalPercentage = items.reduce((acc, item) => acc + item.percentage, 0)

  return (
    <Card className={cn(
      "h-full overflow-hidden border-0 shadow-lg",
      "bg-gradient-to-br from-[#00303B] via-[#00404D] to-[#245E60]",
      className
    )}>
      <CardContent className="p-6 space-y-5">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="p-1.5 rounded-lg bg-white/10 backdrop-blur-sm">
                <TrendingDown className="h-4 w-4 text-[#00C8DC]" />
              </div>
              <h3 className="text-lg font-semibold text-white">
                Saldo Retido
              </h3>
            </div>
            <p className="text-sm text-white/60">
              {retainedPercentage}% retido temporariamente
            </p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold text-white tracking-tight">
              {formatCurrency(totalRetained)}
            </p>
            <span className="text-xs text-white/50 uppercase tracking-wider">USD</span>
          </div>
        </div>

        {/* Segmented Progress Bar */}
        <div className="relative">
          <div className="flex h-2 w-full overflow-hidden rounded-full bg-white/10 backdrop-blur-sm">
            {items.map((item, index) => (
              <div
                key={index}
                className={cn(
                  "h-full transition-all duration-500 ease-out bg-gradient-to-r",
                  item.gradient,
                  index > 0 && "border-l border-white/20"
                )}
                style={{ width: `${(item.percentage / totalPercentage) * 100}%` }}
              />
            ))}
          </div>
          {/* Glow effect */}
          <div className="absolute inset-0 h-2 rounded-full bg-[#00C8DC]/20 blur-md -z-10" />
        </div>

        {/* Items Grid */}
        <div className="grid grid-cols-3 gap-3">
          {items.map((item, index) => (
            <div 
              key={index} 
              className={cn(
                "relative p-3 rounded-xl overflow-hidden",
                "bg-white/5 backdrop-blur-sm border border-white/10",
                "hover:bg-white/10 transition-all duration-300 group"
              )}
            >
              {/* Background gradient glow */}
              <div className={cn(
                "absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300",
                "bg-gradient-to-br",
                item.gradient
              )} />
              
              <div className="relative z-10">
                <div className={cn(
                  "inline-flex p-1.5 rounded-lg mb-2",
                  "bg-gradient-to-br",
                  item.gradient
                )}>
                  <span className="text-white">{item.icon}</span>
                </div>
                <p className="text-xs text-white/60 mb-0.5">{item.label}</p>
                <p className="text-sm font-semibold text-white">
                  {formatCurrency(item.value)}
                </p>
                <span className="text-[10px] text-[#00C8DC] font-medium">
                  {item.percentage}%
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Info Banner */}
        <div className="flex items-start gap-3 p-3 rounded-xl bg-[#00C8DC]/10 border border-[#00C8DC]/20">
          <div className="p-1 rounded-full bg-[#00C8DC]/20">
            <Info className="h-3.5 w-3.5 text-[#00C8DC]" />
          </div>
          <p className="text-xs text-white/70 leading-relaxed">
            Saldo retido por segurança e compliance. Liberações automáticas conforme os prazos estabelecidos.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

