"use client"

import * as React from "react"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, ExternalLink, TrendingUp, DollarSign, FileText, AlertCircle } from "lucide-react"
import { formatCurrency, formatDate } from "@/lib/settlement-utils"
import { getBankHolidayName, isBankBusinessDay } from "@/lib/bank-holidays"
import type { DayLiquidationData } from "../hooks/use-liquidation-calendar"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface DayDetailsSheetProps {
  dayData: DayLiquidationData | null
  isOpen: boolean
  onClose: () => void
}

export function DayDetailsSheet({
  dayData,
  isOpen,
  onClose,
}: DayDetailsSheetProps) {
  if (!dayData) return null

  const holidayName = getBankHolidayName(dayData.date)
  const isBusinessDay = isBankBusinessDay(dayData.date)
  const hasLiquidation = dayData.hasLiquidation

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-2xl overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-[#00C8DC]" />
            Detalhes do Dia
          </SheetTitle>
          <SheetDescription>
            {formatDate(dayData.date)}
          </SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* Indicadores de Status */}
          <div className="flex flex-wrap gap-2">
            {holidayName && (
              <Badge variant="outline" className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200 border-orange-300">
                <AlertCircle className="h-3 w-3 mr-1" />
                {holidayName}
              </Badge>
            )}
            {!isBusinessDay && !holidayName && (
              <Badge variant="outline" className="bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200">
                Fim de Semana
              </Badge>
            )}
            {isBusinessDay && !holidayName && (
              <Badge variant="outline" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                Dia Útil
              </Badge>
            )}
            {hasLiquidation && (
              <Badge variant="outline" className="bg-[#00C8DC]/10 text-[#00C8DC] border-[#00C8DC]/30">
                <TrendingUp className="h-3 w-3 mr-1" />
                Com Liquidação
              </Badge>
            )}
          </div>

          {hasLiquidation ? (
            <>
              {/* Resumo Financeiro */}
              <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-3">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-[#00C8DC]" />
                  Resumo Financeiro
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Valor Bruto</p>
                    <p className="text-lg font-semibold text-foreground">
                      {formatCurrency(dayData.grossValue)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Valor Líquido</p>
                    <p className="text-lg font-semibold text-[#10b981]">
                      {formatCurrency(dayData.netValue)}
                    </p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-xs text-muted-foreground mb-1">Total de Taxas</p>
                    <p className="text-sm font-medium text-red-600 dark:text-red-400">
                      {formatCurrency(dayData.grossValue - dayData.netValue)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Vendas Previstas */}
              <div className="rounded-lg border border-border bg-muted/30 p-4">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-3">
                  <FileText className="h-4 w-4 text-[#00C8DC]" />
                  Vendas Previstas
                </h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-foreground">
                    {dayData.transactionCount}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {dayData.transactionCount === 1 ? "transação" : "transações"}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Total de vendas que compõem este valor
                </p>
              </div>

              {/* Liquidações do Dia */}
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-3">
                  Liquidações Programadas
                </h3>
                <div className="space-y-2">
                  {dayData.settlements.map((settlement) => (
                    <div
                      key={settlement.id}
                      className="rounded-lg border border-border p-3 hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-sm font-medium text-foreground">
                              {settlement.id}
                            </span>
                            <Badge
                              variant="outline"
                              className={cn(
                                "text-xs",
                                settlement.status === "settled"
                                  ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                                  : settlement.status === "processing"
                                  ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                                  : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
                              )}
                            >
                              {settlement.status === "settled"
                                ? "Liquidada"
                                : settlement.status === "processing"
                                ? "Processando"
                                : "Agendada"}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {formatCurrency(settlement.netValue)} líquido
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold text-foreground">
                            {formatCurrency(settlement.grossValue)}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {settlement.transactionCount} transações
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Links de Ação */}
              <div className="space-y-2 pt-4 border-t">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  asChild
                >
                  <Link href={`/financial?tab=analytics&date=${dayData.date.toISOString().split("T")[0]}`}>
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Ver liquidações do dia
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  asChild
                >
                  <Link href={`/financial?tab=overview&date=${dayData.date.toISOString().split("T")[0]}`}>
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Ver transações que compõem esse valor
                  </Link>
                </Button>
              </div>
            </>
          ) : (
            <div className="rounded-lg border border-border bg-muted/30 p-8 text-center">
              <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-sm font-semibold text-foreground mb-2">
                Nenhuma liquidação programada
              </h3>
              <p className="text-xs text-muted-foreground">
                {holidayName
                  ? `Este é um feriado bancário (${holidayName}). Não há liquidações programadas.`
                  : !isBusinessDay
                  ? "Este não é um dia útil bancário. Não há liquidações programadas."
                  : "Não há liquidações programadas para esta data."}
              </p>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}

