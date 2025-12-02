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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { BankAccount } from "@/types/payout"

interface AddBankAccountModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (account: Omit<BankAccount, "id" | "createdAt">) => void
  organizationId: string
}

export function AddBankAccountModal({
  isOpen,
  onClose,
  onSave,
  organizationId,
}: AddBankAccountModalProps) {
  const [bank, setBank] = React.useState("")
  const [agency, setAgency] = React.useState("")
  const [account, setAccount] = React.useState("")
  const [accountType, setAccountType] = React.useState<"checking" | "savings">("checking")
  const [accountHolder, setAccountHolder] = React.useState("")
  const [taxId, setTaxId] = React.useState("")
  const [isDefault, setIsDefault] = React.useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({
      organizationId,
      bank,
      agency,
      account,
      accountType,
      accountHolder,
      taxId,
      isDefault,
    })
    handleReset()
    onClose()
  }

  const handleReset = () => {
    setBank("")
    setAgency("")
    setAccount("")
    setAccountType("checking")
    setAccountHolder("")
    setTaxId("")
    setIsDefault(false)
  }

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Adicionar Nova Conta Bancária</SheetTitle>
          <SheetDescription>
            Adicione uma nova conta bancária para receber saques
          </SheetDescription>
        </SheetHeader>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="bank">Banco</Label>
            <Select value={bank} onValueChange={setBank} required>
              <SelectTrigger id="bank">
                <SelectValue placeholder="Selecione o banco" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Itaú">Itaú</SelectItem>
                <SelectItem value="Bradesco">Bradesco</SelectItem>
                <SelectItem value="Santander">Santander</SelectItem>
                <SelectItem value="Nubank">Nubank</SelectItem>
                <SelectItem value="Banco do Brasil">Banco do Brasil</SelectItem>
                <SelectItem value="Caixa">Caixa</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="agency">Agência</Label>
            <Input
              id="agency"
              value={agency}
              onChange={(e) => setAgency(e.target.value)}
              placeholder="0000"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="account">Conta</Label>
            <Input
              id="account"
              value={account}
              onChange={(e) => setAccount(e.target.value)}
              placeholder="00000-0"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="accountType">Tipo de Conta</Label>
            <Select
              value={accountType}
              onValueChange={(value: "checking" | "savings") => setAccountType(value)}
              required
            >
              <SelectTrigger id="accountType">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="checking">Conta Corrente</SelectItem>
                <SelectItem value="savings">Conta Poupança</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="accountHolder">Titular</Label>
            <Input
              id="accountHolder"
              value={accountHolder}
              onChange={(e) => setAccountHolder(e.target.value)}
              placeholder="Nome do titular"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="taxId">CPF/CNPJ</Label>
            <Input
              id="taxId"
              value={taxId}
              onChange={(e) => setTaxId(e.target.value)}
              placeholder="000.000.000-00 ou 00.000.000/0000-00"
              required
            />
          </div>
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="isDefault"
              checked={isDefault}
              onChange={(e) => setIsDefault(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300"
            />
            <Label htmlFor="isDefault" className="text-sm font-normal cursor-pointer">
              Marcar como conta principal
            </Label>
          </div>
          <div className="flex gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              Cancelar
            </Button>
            <Button type="submit" className="flex-1">
              Salvar Conta
            </Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  )
}


