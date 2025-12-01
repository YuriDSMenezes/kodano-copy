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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  ExternalLink,
  CreditCard,
  User,
  Package,
  Share2,
  Activity,
  Shield,
  Webhook,
} from "lucide-react"
import {
  formatCurrency,
  formatDateTime,
  getStatusLabel,
  getStatusColor,
  getPaymentMethodLabel,
  getAcquirerLabel,
  getCardBrandLabel,
  maskDocument,
  maskPhone,
} from "@/lib/transaction-utils"
import { getMockTransactionDetails } from "@/lib/transaction-mock"
import type { TransactionDetails } from "@/types/transaction"
import Link from "next/link"
import { TransactionTimeline } from "./transaction-timeline"
import { TransactionSplitList } from "./transaction-split-list"
import { TransactionOrderItems } from "./transaction-order-items"
import { cn } from "@/lib/utils"

interface TransactionDetailsSheetProps {
  transactionId: string
  isOpen: boolean
  onClose: () => void
}

export function TransactionDetailsSheet({
  transactionId,
  isOpen,
  onClose,
}: TransactionDetailsSheetProps) {
  const [transaction, setTransaction] = React.useState<TransactionDetails | null>(
    null
  )

  React.useEffect(() => {
    if (isOpen && transactionId) {
      const details = getMockTransactionDetails(transactionId)
      setTransaction(details)
    }
  }, [isOpen, transactionId])

  if (!transaction) return null

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-3xl overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            Detalhes da Transação
          </SheetTitle>
          <SheetDescription>
            {transaction.id} • {transaction.orderId}
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-6 px-4">
          <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Resumo</h3>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Status</p>
                <Badge variant="outline" className={cn(getStatusColor(transaction.status))}>
                  {getStatusLabel(transaction.status)}
                </Badge>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground mb-1">Valor Bruto</p>
                <p className="text-lg font-bold text-foreground">
                  {formatCurrency(transaction.grossValue)}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2 border-t">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Taxas Totais</p>
                <p className="text-sm font-medium text-red-600 dark:text-red-400">
                  -{formatCurrency(transaction.totalFees)}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Valor Líquido</p>
                <p className="text-sm font-bold text-green-600 dark:text-green-400">
                  {formatCurrency(transaction.netValue)}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2 border-t">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Criação</p>
                <p className="text-sm font-medium">{formatDateTime(transaction.createdAt)}</p>
              </div>
              {transaction.authorizedAt && (
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Autorização</p>
                  <p className="text-sm font-medium">{formatDateTime(transaction.authorizedAt)}</p>
                </div>
              )}
              {transaction.capturedAt && (
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Captura</p>
                  <p className="text-sm font-medium">{formatDateTime(transaction.capturedAt)}</p>
                </div>
              )}
              {transaction.settledAt && (
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Liquidação</p>
                  <p className="text-sm font-medium">{formatDateTime(transaction.settledAt)}</p>
                </div>
              )}
            </div>

            <div className="pt-2 border-t space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Método</span>
                <span className="text-sm font-medium">{getPaymentMethodLabel(transaction.paymentMethod)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Adquirente</span>
                <span className="text-sm font-medium">{getAcquirerLabel(transaction.acquirer)}</span>
              </div>
            </div>

            <div className="pt-2 border-t space-y-2">
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link href={`/financial?tab=overview&transaction=${transaction.id}`}>
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Ver no extrato
                </Link>
              </Button>
              {transaction.settlementId && (
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link href={`/financial?tab=analytics&settlement=${transaction.settlementId}`}>
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Ver liquidação associada
                  </Link>
                </Button>
              )}
              {transaction.disputeIds && transaction.disputeIds.length > 0 && (
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link href={`/financial?disputes=${transaction.disputeIds.join(",")}`}>
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Ver disputas relacionadas
                  </Link>
                </Button>
              )}
            </div>
          </div>

          <Tabs defaultValue="payment" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="payment" className="text-xs">
                <CreditCard className="h-3 w-3 mr-1" />
                Pagamento
              </TabsTrigger>
              <TabsTrigger value="customer" className="text-xs">
                <User className="h-3 w-3 mr-1" />
                Cliente
              </TabsTrigger>
              <TabsTrigger value="order" className="text-xs">
                <Package className="h-3 w-3 mr-1" />
                Pedido
              </TabsTrigger>
              <TabsTrigger value="timeline" className="text-xs">
                <Activity className="h-3 w-3 mr-1" />
                Timeline
              </TabsTrigger>
            </TabsList>

            <TabsContent value="payment" className="space-y-4 mt-4">
              <div className="rounded-lg border border-border p-4 space-y-4">
                {transaction.paymentData.type === "card" && (
                  <>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Bandeira</p>
                      <p className="text-sm font-medium">{getCardBrandLabel(transaction.paymentData.brand)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Final do cartão</p>
                      <p className="text-sm font-medium">•••• {transaction.paymentData.last4}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Tipo</p>
                      <p className="text-sm font-medium">
                        {transaction.paymentData.cardType === "credit" ? "Crédito" : "Débito"}
                      </p>
                    </div>
                    {transaction.installments && (
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Parcelas</p>
                        <p className="text-sm font-medium">{transaction.installments}</p>
                      </div>
                    )}
                    {transaction.paymentData.has3DS && (
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">3D Secure</p>
                        <p className="text-sm font-medium">Sim</p>
                        {transaction.paymentData.eci && (
                          <p className="text-xs text-muted-foreground">ECI: {transaction.paymentData.eci}</p>
                        )}
                        {transaction.paymentData.aav && (
                          <p className="text-xs text-muted-foreground">AAV: {transaction.paymentData.aav}</p>
                        )}
                      </div>
                    )}
                  </>
                )}

                {transaction.paymentData.type === "pix" && (
                  <>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Tipo</p>
                      <p className="text-sm font-medium">
                        {transaction.paymentData.pixType === "dynamic_qr" ? "QR Dinâmico" : "Copia e Cola"}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Chave</p>
                      <p className="text-sm font-medium font-mono">{transaction.paymentData.key}</p>
                    </div>
                    {transaction.paymentData.expirationDate && (
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Expiração</p>
                        <p className="text-sm font-medium">
                          {formatDateTime(transaction.paymentData.expirationDate)}
                        </p>
                      </div>
                    )}
                    {transaction.paymentData.status && (
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Status PIX</p>
                        <Badge variant="outline">
                          {transaction.paymentData.status === "paid" ? "Pago" : 
                           transaction.paymentData.status === "pending" ? "Pendente" : "Expirado"}
                        </Badge>
                      </div>
                    )}
                  </>
                )}

                {transaction.paymentData.type === "boleto" && (
                  <>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Linha digitável</p>
                      <p className="text-sm font-medium font-mono">{transaction.paymentData.barcode}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Vencimento</p>
                      <p className="text-sm font-medium">
                        {formatDateTime(transaction.paymentData.dueDate)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Status</p>
                      <Badge variant="outline">
                        {transaction.paymentData.status === "paid" ? "Pago" :
                         transaction.paymentData.status === "issued" ? "Emitido" :
                         transaction.paymentData.status === "cancelled" ? "Cancelado" : "Expirado"}
                      </Badge>
                    </div>
                  </>
                )}

                <div className="pt-4 border-t space-y-2">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">ID Interno</p>
                    <p className="text-sm font-medium font-mono">{transaction.id}</p>
                  </div>
                  {transaction.internalIds.tid && (
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">TID</p>
                      <p className="text-sm font-medium font-mono">{transaction.internalIds.tid}</p>
                    </div>
                  )}
                  {transaction.internalIds.nsu && (
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">NSU</p>
                      <p className="text-sm font-medium font-mono">{transaction.internalIds.nsu}</p>
                    </div>
                  )}
                  {transaction.internalIds.arn && (
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">ARN</p>
                      <p className="text-sm font-medium font-mono">{transaction.internalIds.arn}</p>
                    </div>
                  )}
                  {transaction.internalIds.acquirerId && (
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">ID Adquirente</p>
                      <p className="text-sm font-medium font-mono">{transaction.internalIds.acquirerId}</p>
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="customer" className="space-y-4 mt-4">
              <div className="rounded-lg border border-border p-4 space-y-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Nome</p>
                  <p className="text-sm font-medium">{transaction.customer.name}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">E-mail</p>
                  <p className="text-sm font-medium">{transaction.customer.email}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Documento</p>
                  <p className="text-sm font-medium">{maskDocument(transaction.customer.document)}</p>
                </div>
                {transaction.customer.phone && (
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Telefone</p>
                    <p className="text-sm font-medium">{maskPhone(transaction.customer.phone)}</p>
                  </div>
                )}
                {transaction.customer.billingAddress && (
                  <div className="pt-4 border-t">
                    <p className="text-xs font-semibold mb-2">Endereço de Cobrança</p>
                    <p className="text-sm">
                      {transaction.customer.billingAddress.street}, {transaction.customer.billingAddress.number}
                      {transaction.customer.billingAddress.complement && `, ${transaction.customer.billingAddress.complement}`}
                    </p>
                    <p className="text-sm">
                      {transaction.customer.billingAddress.neighborhood}, {transaction.customer.billingAddress.city} - {transaction.customer.billingAddress.state}
                    </p>
                    <p className="text-sm">{transaction.customer.billingAddress.zipCode}</p>
                  </div>
                )}
                {transaction.customer.shippingAddress && (
                  <div className="pt-4 border-t">
                    <p className="text-xs font-semibold mb-2">Endereço de Entrega</p>
                    <p className="text-sm">
                      {transaction.customer.shippingAddress.street}, {transaction.customer.shippingAddress.number}
                      {transaction.customer.shippingAddress.complement && `, ${transaction.customer.shippingAddress.complement}`}
                    </p>
                    <p className="text-sm">
                      {transaction.customer.shippingAddress.neighborhood}, {transaction.customer.shippingAddress.city} - {transaction.customer.shippingAddress.state}
                    </p>
                    <p className="text-sm">{transaction.customer.shippingAddress.zipCode}</p>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="order" className="space-y-4 mt-4">
              <TransactionOrderItems items={transaction.orderItems} />
            </TabsContent>

            <TabsContent value="timeline" className="space-y-4 mt-4">
              <TransactionTimeline events={transaction.timeline} />
            </TabsContent>
          </Tabs>

          {transaction.splits && transaction.splits.length > 0 && (
            <div className="rounded-lg border border-border p-4 space-y-4">
              <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                <Share2 className="h-4 w-4" />
                Split / Repasse
              </h3>
              <TransactionSplitList splits={transaction.splits} />
            </div>
          )}

          {transaction.riskData && (
            <div className="rounded-lg border border-border p-4 space-y-4">
              <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                <Shield className="h-4 w-4" />
                Risco / Antifraude
              </h3>
              {transaction.riskData.score !== undefined && (
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Score de Risco</p>
                  <p className="text-sm font-medium">{transaction.riskData.score}/100</p>
                </div>
              )}
              {transaction.riskData.decision && (
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Decisão</p>
                  <Badge variant="outline">
                    {transaction.riskData.decision === "approve" ? "Aprovar" :
                     transaction.riskData.decision === "review" ? "Revisar" : "Negar"}
                  </Badge>
                </div>
              )}
              {transaction.riskData.rulesTriggered && transaction.riskData.rulesTriggered.length > 0 && (
                <div>
                  <p className="text-xs text-muted-foreground mb-2">Regras Acionadas</p>
                  <div className="space-y-1">
                    {transaction.riskData.rulesTriggered.map((rule) => (
                      <div key={rule.id} className="text-sm">
                        <span className="font-medium">{rule.name}</span>
                        <Badge variant="outline" className="ml-2">
                          {rule.action === "approve" ? "Aprovar" :
                           rule.action === "review" ? "Revisar" : "Negar"}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {transaction.riskData.externalSystemUrl && (
                <Button variant="outline" className="w-full" asChild>
                  <a href={transaction.riskData.externalSystemUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Ver no sistema antifraude
                  </a>
                </Button>
              )}
            </div>
          )}

          {transaction.webhooks && transaction.webhooks.length > 0 && (
            <div className="rounded-lg border border-border p-4 space-y-4">
              <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                <Webhook className="h-4 w-4" />
                Webhooks / Integrações
              </h3>
              <div className="space-y-3">
                {transaction.webhooks.map((webhook) => (
                  <div key={webhook.id} className="rounded-lg border border-border p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{webhook.eventType}</span>
                      <Badge
                        variant="outline"
                        className={webhook.httpStatus === 200 ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"}
                      >
                        {webhook.httpStatus}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground font-mono">{webhook.url}</p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Tentativas: {webhook.attempts}</span>
                      <span>{formatDateTime(webhook.lastAttemptAt)}</span>
                    </div>
                    {webhook.httpStatus !== 200 && (
                      <Button variant="outline" size="sm" className="w-full">
                        Reprocessar webhook
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}

