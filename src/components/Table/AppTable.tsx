"use client";

import { Table } from "./index";
import { useTable } from "../../hooks/useTable";
import { mockUsers, type User } from "../../mock/user";
import { buildColumns, type ColumnConfig } from "../../hooks/useColumns";

interface AppTableProps {
  userColumnConfigs: ColumnConfig<User>[];
}

export const AppTable = ({
  userColumnConfigs,
}: AppTableProps) => {
  const columns = buildColumns<User>(userColumnConfigs);

  const table = useTable({
    data: mockUsers,
    columns,
    enablePagination: true,
    enableSorting: true,
    enableFiltering: true,
    initialPageSize: 10,
  });

  return (
    <div className="p-6">
      <div className="mb-4">
        <Table.Search
          value={table.getState().globalFilter ?? ""}
          onChange={table.setGlobalFilter}
          placeholder="Buscar usuários..."
        />
      </div>

      <Table table={table} />
      <Table.Pagination table={table} />
    </div>
  );
};