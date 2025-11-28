"use client"

import * as React from "react"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  CheckCircle2,
  Clock,
  Calendar,
  Download,
  ExternalLink,
} from "lucide-react"
import {
  formatCurrency,
  formatDate,
  formatDateTime,
  getSettlementStatusLabel,
  getSettlementStatusColor,
  getSettlementTypeLabel,
  getSettlementTypeColor,
} from "@/lib/settlement-utils"
import { getMockSettlementDetails } from "@/lib/settlement-mock"
import type { SettlementDetails } from "@/types/settlement"
import Link from "next/link"
import { Separator } from "@/components/ui/separator"

interface SettlementDetailsModalProps {
  settlementId: string
  isOpen: boolean
  onClose: () => void
}

export function SettlementDetailsModal({
  settlementId,
  isOpen,
  onClose,
}: SettlementDetailsModalProps) {
  const [settlement, setSettlement] = React.useState<SettlementDetails | null>(
    null
  )

  React.useEffect(() => {
    if (isOpen && settlementId) {
      const details = getMockSettlementDetails(settlementId)
      setSettlement(details)
    }
  }, [isOpen, settlementId])

  if (!settlement) return null

  const getTimelineSteps = () => {
    const steps = [
      {
        label: "Criada",
        date: formatDate(settlement.createdAt),
        completed: true,
      },
      {
        label: "Processando",
        date: settlement.sentToBankAt
          ? formatDate(settlement.sentToBankAt)
          : "Aguardando",
        completed: settlement.status === "processing" || settlement.status === "settled",
      },
      {
        label: "Liquidada",
        date: settlement.confirmedAt
          ? formatDate(settlement.confirmedAt)
          : "-",
        completed: settlement.status === "settled",
      },
    ]
    return steps
  }

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-2xl overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Detalhes da Liquidação</SheetTitle>
          <SheetDescription>
            Informações completas sobre a liquidação
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-6 px-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">ID da Liquidação</p>
              <p className="text-lg font-semibold">{settlement.id}</p>
            </div>
            <Badge
              variant="outline"
              className={getSettlementStatusColor(settlement.status)}
            >
              {getSettlementStatusLabel(settlement.status)}
            </Badge>
          </div>

          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
            <div className="space-y-4 flex item-center justify-between">
              <div>
                <h3 className="text-sm font-semibold mb-2">Timeline</h3>
                {getTimelineSteps().map((step, index) => (
                  <div key={step.label} className="flex items-start gap-3">
                    <div className="flex flex-col items-center">
                      <div
                        className={`rounded-full p-1.5 ${
                          step.completed
                            ? "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-200"
                            : "bg-gray-100 text-gray-400 dark:bg-gray-800 dark:text-gray-600"
                        }`}
                      >
                        {step.completed ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          <Clock className="h-4 w-4" />
                        )}
                      </div>
                      {index < getTimelineSteps().length - 1 && (
                        <div
                          className={`w-0.5 h-8 mt-1 ${
                            step.completed ? "bg-green-200 dark:bg-green-800" : "bg-gray-200 dark:bg-gray-700"
                          }`}
                        />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{step.label}</p>
                      <p className="text-xs text-muted-foreground">{step.date}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <h3 className="text-sm font-semibold mb-2">Datas</h3>
                <div className="flex flex-col gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Criação</p>
                    <p className="font-medium">
                      {formatDateTime(settlement.createdAt)}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Previsão</p>
                    <p className="font-medium">
                      {formatDate(settlement.expectedDate)}
                    </p>
                  </div>
                  {settlement.sentToBankAt && (
                    <div>
                      <p className="text-muted-foreground">Envio para banco</p>
                      <p className="font-medium">
                        {formatDateTime(settlement.sentToBankAt)}
                      </p>
                    </div>
                  )}
                  {settlement.confirmedAt && (
                    <div>
                      <p className="text-muted-foreground">Confirmação</p>
                      <p className="font-medium">
                        {formatDateTime(settlement.confirmedAt)}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
            <h3 className="text-sm font-semibold mb-3">Resumo Financeiro</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  Total de vendas incluídas
                </span>
                <span className="font-medium">
                  {settlement.transactionCount} vendas -{" "}
                  {formatCurrency(settlement.grossValue)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Taxa MDR</span>
                <span className="text-red-600 dark:text-red-400">
                  - {formatCurrency(settlement.feesBreakdown.mdr)}
                </span>
              </div>
              {settlement.feesBreakdown.anticipation > 0 && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    Taxa de Antecipação
                  </span>
                  <span className="text-red-600 dark:text-red-400">
                    - {formatCurrency(settlement.feesBreakdown.anticipation)}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-muted-foreground">Taxas Fixas</span>
                <span className="text-red-600 dark:text-red-400">
                  - {formatCurrency(settlement.feesBreakdown.fixed)}
                </span>
              </div>
              {settlement.chargebacks > 0 && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    Chargebacks/Estornos
                  </span>
                  <span className="text-red-600 dark:text-red-400">
                    - {formatCurrency(settlement.chargebacks)}
                  </span>
                </div>
              )}
              {settlement.adjustments !== 0 && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Ajustes</span>
                  <span
                    className={
                      settlement.adjustments > 0
                        ? "text-green-600 dark:text-green-400"
                        : "text-red-600 dark:text-red-400"
                    }
                  >
                    {settlement.adjustments > 0 ? "+" : ""}
                    {formatCurrency(settlement.adjustments)}
                  </span>
                </div>
              )}
              <div className="border-t pt-2 mt-2 flex justify-between font-semibold">
                <span>Valor Líquido Enviado</span>
                <span className="text-green-600 dark:text-green-400">
                  {formatCurrency(settlement.netValue)}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
            <h3 className="text-sm font-semibold mb-3">Dados Bancários</h3>
            <div className="space-y-2 text-sm flex flex-wrap justify-between">
              <div className="flex items-center gap-2">
                <span className="font-medium">{settlement.bank}</span>
                <Badge variant="outline" className={getSettlementTypeColor(settlement.type)}>
                  {getSettlementTypeLabel(settlement.type)}
                </Badge>
              </div>
              <div>
                <p className="text-muted-foreground">Agência</p>
                <p className="font-medium">{settlement.agency}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Conta</p>
                <p className="font-medium">****{settlement.account.slice(-4)}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Titular</p>
                <p className="font-medium">{settlement.accountHolder}</p>
              </div>
              <div>
                <p className="text-muted-foreground">CPF/CNPJ</p>
                <p className="font-medium">{settlement.taxId}</p>
              </div>
            </div>
          </div>

          {settlement.proofUrl && (
            <div>
              <Button variant="outline" className="w-full" asChild>
                <a href={settlement.proofUrl} download>
                  <Download className="h-4 w-4 mr-2" />
                  Comprovante de Pagamento
                </a>
              </Button>
            </div>
          )}

          <div>
            <Button variant="outline" className="w-full" asChild>
              <Link href={`/transactions?settlement=${settlement.id}`}>
                <ExternalLink className="h-4 w-4 mr-2" />
                Ver todas as transações desta liquidação
              </Link>
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}

