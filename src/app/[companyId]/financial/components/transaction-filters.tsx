"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card } from "@/components/ui/card"
import { X, Filter, Calendar } from "lucide-react"
import type { TransactionFilters } from "@/types/transaction"
import { cn } from "@/lib/utils"

interface TransactionFiltersProps {
  filters: TransactionFilters
  onFiltersChange: (filters: TransactionFilters) => void
  onClear: () => void
}

export function TransactionFiltersPanel({
  filters,
  onFiltersChange,
  onClear,
}: TransactionFiltersProps) {
  const [isOpen, setIsOpen] = React.useState(false)

  const updateFilter = (key: keyof TransactionFilters, value: any) => {
    onFiltersChange({ ...filters, [key]: value })
  }

  const updatePeriod = (updates: Partial<TransactionFilters["period"]>) => {
    onFiltersChange({
      ...filters,
      period: { ...filters.period, ...updates },
    })
  }

  const updateCustomer = (updates: Partial<TransactionFilters["customer"]>) => {
    onFiltersChange({
      ...filters,
      customer: { ...filters.customer, ...updates },
    })
  }

  const hasActiveFilters = React.useMemo(() => {
    return !!(
      filters.period?.startDate ||
      filters.period?.endDate ||
      filters.status?.length ||
      filters.paymentMethod?.length ||
      filters.acquirer?.length ||
      filters.cardBrand?.length ||
      filters.valueRange?.min ||
      filters.valueRange?.max ||
      filters.orderId ||
      filters.customer?.email ||
      filters.customer?.name ||
      filters.customer?.document ||
      filters.customer?.phone
    )
  }, [filters])

  return (
    <div className="space-y-4">
      {/* Botão de toggle e ações */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2"
        >
          <Filter className="h-4 w-4" />
          Filtros
          {hasActiveFilters && (
            <span className="ml-1 rounded-full bg-[#00C8DC] text-white text-xs px-2 py-0.5">
              {Object.keys(filters).length}
            </span>
          )}
        </Button>

        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={onClear}>
            <X className="h-4 w-4 mr-1" />
            Limpar filtros
          </Button>
        )}
      </div>

      {/* Painel de filtros */}
      {isOpen && (
        <Card className="p-6 space-y-6">
          {/* Período */}
          <div className="space-y-3">
            <Label className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Período
            </Label>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <Select
                value={filters.period?.type || "creation"}
                onValueChange={(value) => updatePeriod({ type: value as any })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="creation">Data de criação</SelectItem>
                  <SelectItem value="capture">Data de captura</SelectItem>
                  <SelectItem value="settlement">Data de liquidação</SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={filters.period?.preset || "custom"}
                onValueChange={(value) => {
                  if (value === "custom") {
                    updatePeriod({ preset: "custom" })
                  } else {
                    const now = new Date()
                    let startDate: Date
                    let endDate: Date = now

                    switch (value) {
                      case "today":
                        startDate = new Date(now.setHours(0, 0, 0, 0))
                        break
                      case "last7days":
                        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
                        break
                      case "currentMonth":
                        startDate = new Date(now.getFullYear(), now.getMonth(), 1)
                        break
                      default:
                        startDate = new Date()
                    }

                    updatePeriod({
                      preset: value as any,
                      startDate,
                      endDate,
                    })
                  }
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Preset" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Hoje</SelectItem>
                  <SelectItem value="last7days">Últimos 7 dias</SelectItem>
                  <SelectItem value="currentMonth">Este mês</SelectItem>
                  <SelectItem value="custom">Personalizado</SelectItem>
                </SelectContent>
              </Select>

              <Input
                type="date"
                value={
                  filters.period?.startDate
                    ? filters.period.startDate.toISOString().split("T")[0]
                    : ""
                }
                onChange={(e) =>
                  updatePeriod({
                    startDate: e.target.value ? new Date(e.target.value) : undefined,
                  })
                }
                placeholder="Data inicial"
              />

              <Input
                type="date"
                value={
                  filters.period?.endDate
                    ? filters.period.endDate.toISOString().split("T")[0]
                    : ""
                }
                onChange={(e) =>
                  updatePeriod({
                    endDate: e.target.value ? new Date(e.target.value) : undefined,
                  })
                }
                placeholder="Data final"
              />
            </div>
          </div>

          {/* Status */}
          <div className="space-y-3">
            <Label>Status</Label>
            <Select
              value={filters.status?.join(",") || ""}
              onValueChange={(value) =>
                updateFilter("status", value ? value.split(",") : undefined)
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecione os status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="authorized,captured">Autorizado, Capturado</SelectItem>
                <SelectItem value="pending">Pendente</SelectItem>
                <SelectItem value="refused">Recusado</SelectItem>
                <SelectItem value="refunded">Estornado</SelectItem>
                <SelectItem value="chargeback">Chargeback</SelectItem>
                <SelectItem value="cancelled">Cancelado</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Método de pagamento e Adquirente */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <Label>Método de pagamento</Label>
              <Select
                value={filters.paymentMethod?.join(",") || ""}
                onValueChange={(value) =>
                  updateFilter("paymentMethod", value ? value.split(",") : undefined)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="card">Cartão</SelectItem>
                  <SelectItem value="pix">PIX</SelectItem>
                  <SelectItem value="boleto">Boleto</SelectItem>
                  <SelectItem value="voucher">Voucher</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label>Adquirente</Label>
              <Select
                value={filters.acquirer?.join(",") || ""}
                onValueChange={(value) =>
                  updateFilter("acquirer", value ? value.split(",") : undefined)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cielo">Cielo</SelectItem>
                  <SelectItem value="stone">Stone</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Bandeira */}
          <div className="space-y-3">
            <Label>Bandeira</Label>
            <Select
              value={filters.cardBrand?.join(",") || ""}
              onValueChange={(value) =>
                updateFilter("cardBrand", value ? value.split(",") : undefined)
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecione as bandeiras" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="visa">Visa</SelectItem>
                <SelectItem value="mastercard">Mastercard</SelectItem>
                <SelectItem value="elo">Elo</SelectItem>
                <SelectItem value="amex">American Express</SelectItem>
                <SelectItem value="hipercard">Hipercard</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Faixa de valor */}
          <div className="space-y-3">
            <Label>Faixa de valor</Label>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs text-muted-foreground">Mínimo</Label>
                <Input
                  type="number"
                  step="0.01"
                  value={filters.valueRange?.min || ""}
                  onChange={(e) =>
                    updateFilter("valueRange", {
                      ...filters.valueRange,
                      min: e.target.value ? parseFloat(e.target.value) : undefined,
                    })
                  }
                  placeholder="0.00"
                />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Máximo</Label>
                <Input
                  type="number"
                  step="0.01"
                  value={filters.valueRange?.max || ""}
                  onChange={(e) =>
                    updateFilter("valueRange", {
                      ...filters.valueRange,
                      max: e.target.value ? parseFloat(e.target.value) : undefined,
                    })
                  }
                  placeholder="0.00"
                />
              </div>
            </div>
          </div>

          {/* Order ID */}
          <div className="space-y-3">
            <Label>Order ID / Referência</Label>
            <Input
              value={filters.orderId || ""}
              onChange={(e) => updateFilter("orderId", e.target.value || undefined)}
              placeholder="ORD-12345"
            />
          </div>

          {/* Cliente */}
          <div className="space-y-3">
            <Label>Cliente</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <Label className="text-xs text-muted-foreground">E-mail</Label>
                <Input
                  value={filters.customer?.email || ""}
                  onChange={(e) =>
                    updateCustomer({ email: e.target.value || undefined })
                  }
                  placeholder="email@example.com"
                />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Nome</Label>
                <Input
                  value={filters.customer?.name || ""}
                  onChange={(e) => updateCustomer({ name: e.target.value || undefined })}
                  placeholder="Nome do cliente"
                />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Documento</Label>
                <Input
                  value={filters.customer?.document || ""}
                  onChange={(e) =>
                    updateCustomer({ document: e.target.value || undefined })
                  }
                  placeholder="CPF/CNPJ"
                />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Telefone</Label>
                <Input
                  value={filters.customer?.phone || ""}
                  onChange={(e) =>
                    updateCustomer({ phone: e.target.value || undefined })
                  }
                  placeholder="(11) 98765-4321"
                />
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}

