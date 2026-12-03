"use client";

import type { Product } from "@/lib/ishop/product-type";
import { useGetAllProductsQuery } from "@/redux/service/ishop";

export default function ProductCardComponent() {
  const { data, isLoading, isError, error } = useGetAllProductsQuery({
    page: 0,
    size: 12,
  });

  if (isLoading) return <div>Loading...</div>;
  if (isError) {
    return (
      <div>
        Error:{" "}
        {"status" in error
          ? `HTTP ${error.status}`
          : (error.message ?? "Failed to load products")}
      </div>
    );
  }

  return (
    /* Responsive Grid: 1 col on mobile, 2 on tablet, 3 on laptop, 4 on desktop */
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {data?.content.map(({ uuid, name, priceOut, thumbnail }: Product) => (
        <div
          key={uuid}
          className="border border-gray-200 rounded-xl p-4 bg-white flex flex-col"
        >
          {thumbnail ? (
            <img
              src={thumbnail}
              alt={name}
              className="w-full h-48 object-cover rounded-lg"
            />
          ) : (
            <div className="w-full h-48 rounded-lg bg-gray-100 flex items-center justify-center text-sm text-gray-500">
              No image
            </div>
          )}

          <h3 className="text-lg font-bold mt-2 truncate">{name}</h3>
          <p className="text-gray-600">${priceOut.toFixed(2)}</p>
        </div>
      ))}
    </div>
  );
}
