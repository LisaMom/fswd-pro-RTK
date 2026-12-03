
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Product, ProductResponse } from "@/types/product";

export const ishopApi = createApi({
  reducerPath: "ishopApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "https://ishop.cheat.casa/api/v1/",
  }),

  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      async queryFn(_arg, _api, _extraOptions, baseQuery) {
        // Fetch the first page
        const firstResult = await baseQuery("products");

        if (firstResult.error) {
          return { error: firstResult.error };
        }

        const firstPage = firstResult.data as ProductResponse;

        // Fetch the remaining pages
        const remainingResults = await Promise.all(
          Array.from(
            { length: firstPage.totalPages - 1 },
            (_, index) =>
              baseQuery({
                url: "products",
                params: {
                  page: index + 1,
                  size: firstPage.size,
                },
              })
          )
        );

        // Handle errors from remaining requests
        for (const result of remainingResults) {
          if (result.error) {
            return { error: result.error };
          }
        }

        // Combine all products into one array
        const products: Product[] = [
          ...firstPage.content,
          ...remainingResults.flatMap(
            (result) =>
              (result.data as ProductResponse).content
          ),
        ];

        return { data: products };
      },
    }),
  }),
});

export const { useGetProductsQuery } = ishopApi;
