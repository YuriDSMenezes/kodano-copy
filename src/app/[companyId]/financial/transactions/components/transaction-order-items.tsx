"use client"

import * as React from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { formatCurrency } from "@/lib/transaction-utils"
import type { OrderItem } from "@/types/transaction"

interface TransactionOrderItemsProps {
  items: OrderItem[]
}

export function TransactionOrderItems({ items }: TransactionOrderItemsProps) {
  if (!items || items.length === 0) {
    return (
      <div className="text-sm text-muted-foreground text-center py-4">
        Nenhum item encontrado
      </div>
    )
  }

  const total = items.reduce((sum, item) => sum + item.totalPrice, 0)

  return (
    <div className="space-y-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>SKU</TableHead>
            <TableHead>Produto</TableHead>
            <TableHead className="text-right">Quantidade</TableHead>
            <TableHead className="text-right">Preço Unit.</TableHead>
            <TableHead className="text-right">Total</TableHead>
            <TableHead>Categoria</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item, index) => (
            <TableRow key={index}>
              <TableCell className="font-mono text-sm">{item.sku}</TableCell>
              <TableCell className="font-medium">{item.name}</TableCell>
              <TableCell className="text-right">{item.quantity}</TableCell>
              <TableCell className="text-right">
                {formatCurrency(item.unitPrice)}
              </TableCell>
              <TableCell className="text-right font-medium">
                {formatCurrency(item.totalPrice)}
              </TableCell>
              <TableCell className="text-muted-foreground">
                {item.category || "-"}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="flex justify-end pt-2 border-t">
        <div className="text-right">
          <p className="text-sm text-muted-foreground mb-1">Total</p>
          <p className="text-lg font-bold text-foreground">
            {formatCurrency(total)}
          </p>
        </div>
      </div>
    </div>
  )
}

