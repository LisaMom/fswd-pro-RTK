"use client";

import { createColumnHelper } from "@tanstack/react-table";
import { ArrowUpDown, MoreHorizontal } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Product } from "@/lib/ishop/product-type";

import { type DataTableFeatures } from "./data-table-features";

const columnHelper = createColumnHelper<DataTableFeatures, Product>();

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export const columns = columnHelper.columns([
  columnHelper.display({
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={
          table.getIsSomePageRowsSelected() &&
          !table.getIsAllPageRowsSelected()
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  }),
  columnHelper.accessor("name", {
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Product
        <ArrowUpDown />
      </Button>
    ),
    cell: ({ row }) => {
      const product = row.original;
      return (
        <div className="flex items-center gap-3 min-w-[220px] max-w-[320px]">
          {product.thumbnail ? (
            <img
              src={product.thumbnail}
              alt={product.name}
              className="size-10 shrink-0 rounded-md border object-cover bg-muted"
            />
          ) : (
            <div className="size-10 shrink-0 rounded-md border bg-muted flex items-center justify-center text-xs text-muted-foreground">
              N/A
            </div>
          )}
          <div className="min-w-0">
            <div className="font-medium truncate" title={product.name}>
              {product.name}
            </div>
            {product.warranty && (
              <div
                className="text-xs text-muted-foreground truncate"
                title={product.warranty}
              >
                {product.warranty}
              </div>
            )}
          </div>
        </div>
      );
    },
  }),
  columnHelper.accessor((row) => row.category?.name ?? "Uncategorized", {
    id: "category",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Category
        <ArrowUpDown />
      </Button>
    ),
    cell: ({ row }) => (
      <Badge variant="secondary">{row.getValue("category")}</Badge>
    ),
  }),
  columnHelper.accessor(
    (row) => {
      const spec = row.computerSpec;
      if (!spec) return "—";
      return `${spec.processor} · ${spec.ram} · ${spec.storage}`;
    },
    {
      id: "specs",
      header: "Specs",
      cell: ({ row }) => {
        const specs = row.getValue("specs") as string;
        return (
          <div className="max-w-[260px] truncate text-muted-foreground" title={specs}>
            {specs}
          </div>
        );
      },
    }
  ),
  columnHelper.accessor("priceOut", {
    header: ({ column }) => (
      <div className="flex justify-end">
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Price
          <ArrowUpDown />
        </Button>
      </div>
    ),
    sortFn: "basic",
    cell: ({ row }) => {
      const price = Number(row.getValue("priceOut") ?? 0);
      const discount = row.original.discount;
      return (
        <div className="flex items-center justify-end gap-1.5 font-medium tabular-nums">
          {discount > 0 && (
            <Badge variant="outline" className="text-[11px]">
              -{discount}%
            </Badge>
          )}
          <span>{currencyFormatter.format(price)}</span>
        </div>
      );
    },
  }),
  columnHelper.accessor("stockQuantity", {
    header: ({ column }) => (
      <div className="flex justify-end">
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Stock
          <ArrowUpDown />
        </Button>
      </div>
    ),
    sortFn: "basic",
    cell: ({ row }) => (
      <div className="text-right font-medium tabular-nums">
        {row.getValue("stockQuantity")}
      </div>
    ),
  }),
  columnHelper.accessor(
    (row) => (row.availability ? "In Stock" : "Out of Stock"),
    {
      id: "availability",
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Status
          <ArrowUpDown />
        </Button>
      ),
      cell: ({ row }) => {
        const inStock = row.original.availability;
        return (
          <Badge variant={inStock ? "default" : "destructive"}>
            {row.getValue("availability")}
          </Badge>
        );
      },
    }
  ),
  columnHelper.display({
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const product = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant="ghost" size="icon-xs" />}
          >
            <span className="sr-only">Open menu</span>
            <MoreHorizontal />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem
                onClick={() => navigator.clipboard.writeText(product.uuid)}
              >
                Copy product UUID
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => navigator.clipboard.writeText(product.name)}
              >
                Copy product name
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem
                onClick={() =>
                  navigator.clipboard.writeText(
                    JSON.stringify(product, null, 2)
                  )
                }
              >
                Copy product JSON
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  }),
]);
