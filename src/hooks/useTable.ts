import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  ColumnDef,
  PaginationState,
  SortingState,
} from "@tanstack/react-table";
import { useState } from "react";

interface UseTableOptions<TData> {
  data: TData[];
  columns: ColumnDef<TData, unknown>[];
  enablePagination?: boolean;
  enableSorting?: boolean;
  enableFiltering?: boolean;
  initialPageSize?: number;
}

export function useTable<TData>({
  data,
  columns,
  enablePagination = true,
  enableSorting = true,
  enableFiltering = false,
  initialPageSize = 10,
}: UseTableOptions<TData>) {
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: initialPageSize,
  });
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState("");

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    ...(enablePagination && {
      getPaginationRowModel: getPaginationRowModel(),
      onPaginationChange: setPagination,
    }),
    ...(enableSorting && {
      getSortedRowModel: getSortedRowModel(),
      onSortingChange: setSorting,
    }),
    ...(enableFiltering && {
      getFilteredRowModel: getFilteredRowModel(),
      onGlobalFilterChange: setGlobalFilter,
    }),
    state: {
      ...(enablePagination && { pagination }),
      ...(enableSorting && { sorting }),
      ...(enableFiltering && { globalFilter }),
    },
  });

  return table;
}
