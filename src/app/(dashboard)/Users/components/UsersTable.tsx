"use client"

import { AppTable } from "@/components/Table/AppTable"
import { useUsersColumns } from "../hooks/useUsersColumns"
import type { ColumnConfig } from "@/hooks/useColumns"
import type { User } from "@/mock/user"

export function UsersTable() {
  const userColumnConfigs = useUsersColumns()

  return <AppTable userColumnConfigs={userColumnConfigs as ColumnConfig<User>[]} />
}

