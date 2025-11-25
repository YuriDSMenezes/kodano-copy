"use client";

import { useMemo } from "react";
import { type ColumnConfig } from "../../../../hooks/useColumns";
import type { User } from "../../../../mock/user";

type UseUsersColumnsOptions = {
  onEdit?: (user: User) => void;
  onDelete?: (user: User) => void;
};

export function useUsersColumns(options: UseUsersColumnsOptions = {}) {
  const { onEdit, onDelete } = options;

  const configs = useMemo<ColumnConfig<User>[]>(() => [
    { type: "accessor", key: "id", header: "ID", enableSorting: true },
    { type: "accessor", key: "name", header: "Nome", enableSorting: true },
    { type: "accessor", key: "email", header: "Email" },
    {
      type: "accessor",
      key: "role",
      header: "Função",
      cell: (value) => (
        <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded">{value}</span>
      ),
    },
    {
      type: "accessor",
      key: "status",
      header: "Status",
      cell: (value) => {
        const isActive = value === "active";
        return (
          <span
            className={`px-2 py-1 rounded ${
              isActive ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-700"
            }`}
          >
            {isActive ? "Ativo" : "Inativo"}
          </span>
        );
      },
    },
    {
      type: "accessor",
      key: "createdAt",
      header: "Criado em",
      cell: (value) => new Date(value as string).toLocaleDateString("pt-BR"),
      enableSorting: true,
    },
    {
      type: "display",
      id: "actions",
      header: "Ações",
      cell: (row) => (
        <div className="flex items-center gap-2">
          <button
            className="px-2 py-1 text-sm border rounded disabled:opacity-50"
            onClick={() => onEdit?.(row)}
            disabled={row.status !== "active"}
          >
            Editar
          </button>
          <button
            className="px-2 py-1 text-sm border rounded text-red-600 border-red-300 disabled:opacity-50"
            onClick={() => onDelete?.(row)}
            disabled={row.role === "admin"}
          >
            Excluir
          </button>
        </div>
      ),
    },
  ], [onEdit, onDelete]);

  return configs;
}