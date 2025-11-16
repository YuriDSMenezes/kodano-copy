import { createColumnHelper, type ColumnDef } from "@tanstack/react-table";
import type { ReactNode } from "react";

type AccessorColumn<T, K extends keyof T> = {
  type: "accessor";
  key: K;
  header?: ReactNode;
  cell?: (value: T[K], row: T) => ReactNode;
  enableSorting?: boolean;
  size?: number;
};

type DisplayColumn<T> = {
  type: "display";
  id: string;
  header?: ReactNode;
  cell: (row: T) => ReactNode;
  size?: number;
};

export type ColumnConfig<T> =
  | AccessorColumn<T, keyof T>
  | DisplayColumn<T>;

export function buildColumns<T>(configs: ColumnConfig<T>[]): ColumnDef<T, unknown>[] {
  const helper = createColumnHelper<T>();

  return configs.map((cfg) => {
    if (cfg.type === "display") {
      return helper.display({
        id: cfg.id,
        header: cfg.header,
        size: cfg.size,
        cell: (ctx) => cfg.cell(ctx.row.original),
      });
    }

    const key = cfg.key as keyof T;
    return helper.accessor(key, {
      header: cfg.header,
      size: cfg.size,
      enableSorting: cfg.enableSorting,
      cell: (info) => {
        const row = info?.row?.original as T;
        const value = row?.[cfg.key as keyof T];
        return cfg.cell ? cfg.cell(value as T[keyof T], row) : value as T[keyof T];
      },
    });
  });
}