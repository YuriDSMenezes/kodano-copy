"use client"

import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table"
import { useUsersColumns } from "../hooks/useUsersColumns"
import type { ColumnConfig } from "@/hooks/useColumns"
import type { User } from "@/mock/user"

export function UsersTable() {
  const userColumnConfigs = useUsersColumns()

  return (
    <Table>
      <TableBody>
        <TableRow>
          <TableCell>1</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}
