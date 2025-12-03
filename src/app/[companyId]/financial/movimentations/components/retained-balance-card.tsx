"use client"

import * as React from "react"
import { Shield, TrendingDown, AlertCircle, Lock, Info } from "lucide-react"
import { cn } from "@/lib/utils"

interface RetainedItem {
  label: string
  percentage: number
  value: number
  icon: React.ReactNode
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
  },
  { 
    label: "Disputa", 
    percentage: 8, 
    value: 8060.50, 
    icon: <AlertCircle className="h-4 w-4" />,
  },
  { 
    label: "Política", 
    percentage: 2, 
    value: 2710.20, 
    icon: <Lock className="h-4 w-4" />,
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
    <div className={cn(
      "bg-white rounded-xl p-6 border border-financial-gray-200",
      className
    )}>
      <div className="flex items-start justify-between mb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <TrendingDown className="h-5 w-5 text-financial-gray-600" />
            <h3 className="text-lg font-semibold text-financial-gray-900">
              Saldo Retido
            </h3>
          </div>
          <p className="text-sm text-financial-gray-500">
            {retainedPercentage}% retido temporariamente
          </p>
        </div>
        <div className="text-right">
          <p className="text-3xl font-bold text-financial-gray-900 tracking-tight">
            {formatCurrency(totalRetained)}
          </p>
          <span className="text-xs text-financial-gray-400 uppercase tracking-wider">USD</span>
        </div>
      </div>

      <div className="mb-5">
        <div className="flex h-2 w-full overflow-hidden rounded-full bg-financial-gray-100">
          {items.map((item, index) => {
            const colors = [
              "bg-[var(--color-financial-success-primary)]",
              "bg-[var(--color-financial-warning-primary)]",
              "bg-[var(--color-financial-gray-600)]"
            ]
            return (
              <div
                key={index}
                className={cn(
                  "h-full transition-all duration-500 ease-out",
                  colors[index],
                  index > 0 && "border-l border-white"
                )}
                style={{ width: `${(item.percentage / totalPercentage) * 100}%` }}
              />
            )
          })}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-5">
        {items.map((item, index) => {
          const bgColors = [
            "bg-[var(--color-financial-success-light)]",
            "bg-[var(--color-financial-warning-light)]",
            "bg-[var(--color-financial-gray-50)]"
          ]
          const iconColors = [
            "text-[var(--color-financial-success-primary)]",
            "text-[var(--color-financial-warning-primary)]",
            "text-[var(--color-financial-gray-600)]"
          ]
          return (
            <div 
              key={index} 
              className={cn(
                "p-3 rounded-lg border border-financial-gray-200",
                bgColors[index],
                "hover:bg-opacity-80 transition-all duration-200"
              )}
            >
              <div className={cn(
                "inline-flex p-1.5 rounded-lg mb-2",
                iconColors[index]
              )}>
                {item.icon}
              </div>
              <p className="text-xs text-financial-gray-500 mb-0.5">{item.label}</p>
              <p className="text-sm font-semibold text-financial-gray-900">
                {formatCurrency(item.value)}
              </p>
              <span className="text-[10px] text-financial-gray-500 font-medium">
                {item.percentage}%
              </span>
            </div>
          )
        })}
      </div>

      <div className="flex items-start gap-3 p-3 rounded-lg bg-financial-gray-50 border border-financial-gray-200">
        <div className="p-1 rounded-full bg-financial-gray-200">
          <Info className="h-3.5 w-3.5 text-financial-gray-600" />
        </div>
        <p className="text-xs text-financial-gray-600 leading-relaxed">
          Saldo retido por segurança e compliance. Liberações automáticas conforme os prazos estabelecidos.
        </p>
      </div>
    </div>
  )
}

