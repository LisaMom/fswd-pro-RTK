"use client";

import { RefreshCw } from "lucide-react";

import { columns } from "@/components/data-table/columns";
import { DataTable } from "@/components/data-table/data-table";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/ishop/product-type";
import { useGetAllProductsQuery } from "@/redux/service/ishop";

const EMPTY_PRODUCTS: Product[] = [];

interface DataTableComponentProps {
  showHeader?: boolean;
}

export default function DataTableComponent({
  showHeader = true,
}: DataTableComponentProps) {
  const { data, isLoading, isFetching, isError, error, refetch } =
    useGetAllProductsQuery();

  const products = data?.content ?? EMPTY_PRODUCTS;
  const totalCount = data?.totalElements ?? products.length;

  return (
    <div className={showHeader ? "container mx-auto py-10 px-4" : "w-full"}>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
        {showHeader ? (
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Products</h1>
            <p className="text-sm text-muted-foreground">
              {isLoading
                ? "Loading products from iShop API..."
                : `Showing ${products.length} of ${totalCount} products`}
            </p>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            {isLoading
              ? "Loading products from iShop API..."
              : `Showing ${products.length} of ${totalCount} products`}
          </p>
        )}
        <Button
          variant="outline"
          size="sm"
          onClick={() => refetch()}
          disabled={isFetching}
        >
          <RefreshCw className={isFetching ? "animate-spin" : ""} />
          Refresh
        </Button>
      </div>

      {isLoading ? (
        <div className="rounded-md border p-8 text-center text-sm text-muted-foreground">
          Loading products...
        </div>
      ) : isError ? (
        <div className="rounded-md border border-destructive/40 bg-destructive/5 p-6 text-sm text-destructive flex items-center justify-between gap-4">
          <span>
            Failed to load products:{" "}
            {"status" in error
              ? `HTTP ${error.status}`
              : error.message ?? "Unknown error"}
          </span>
          <Button variant="outline" size="sm" onClick={() => refetch()}>
            Retry
          </Button>
        </div>
      ) : (
        <DataTable
          columns={columns}
          data={products}
          getRowId={(row) => row.uuid}
        />
      )}
    </div>
  );
}
