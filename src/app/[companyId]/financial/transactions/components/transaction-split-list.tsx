"use client"

import * as React from "react"
import { Badge } from "@/components/ui/badge"
import { formatCurrency } from "@/lib/transaction-utils"
import type { SplitRecipient } from "@/types/transaction"
import { Store, Users } from "lucide-react"
import { cn } from "@/lib/utils"

interface TransactionSplitListProps {
  splits: SplitRecipient[]
}

export function TransactionSplitList({ splits }: TransactionSplitListProps) {
  if (!splits || splits.length === 0) {
    return (
      <div className="text-sm text-muted-foreground text-center py-4">
        Nenhum split/repasse configurado para esta transação
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {splits.map((split, index) => (
        <div
          key={split.receiverId}
          className="rounded-lg border border-border p-4 space-y-2"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-medium text-foreground">
                  {split.receiverName}
                </span>
                {split.isMarketplace && (
                  <Badge variant="outline" className="text-xs">
                    <Store className="h-3 w-3 mr-1" />
                    Marketplace
                  </Badge>
                )}
                {split.isSubAccount && (
                  <Badge variant="outline" className="text-xs">
                    <Users className="h-3 w-3 mr-1" />
                    Subconta
                  </Badge>
                )}
              </div>
              <p className="text-xs text-muted-foreground">
                ID: {split.receiverId}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 border-t">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Repasse</p>
              <p className="text-sm font-medium text-foreground">
                {split.percentage
                  ? `${split.percentage}%`
                  : formatCurrency(split.fixedAmount || 0)}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Taxas</p>
              <p className="text-sm font-medium text-red-600 dark:text-red-400">
                -{formatCurrency(split.fees)}
              </p>
            </div>
            <div className="col-span-2">
              <p className="text-xs text-muted-foreground mb-1">Valor Líquido</p>
              <p className="text-sm font-bold text-green-600 dark:text-green-400">
                {formatCurrency(split.netValue)}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

