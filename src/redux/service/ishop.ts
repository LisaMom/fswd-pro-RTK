import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type {
  GetAllProductsParams,
  ProductsResponse,
} from "@/lib/ishop/product-type";

export const ishopApi = createApi({
  reducerPath: "ishopApi",
  baseQuery: fetchBaseQuery({
    baseUrl:
      process.env.NEXT_PUBLIC_ISHOP_BASE_URL ??
      "https://ishop.cheat.casa/api/v1",
  }),
  tagTypes: ["Products"],
  endpoints: (builder) => ({
    getAllProducts: builder.query<ProductsResponse, GetAllProductsParams | void>({
      query: (params) => {
        const page = params?.page ?? 0;
        const size = params?.size ?? 1000;
        return {
          url: "/products",
          params: { page, size },
        };
      },
      providesTags: ["Products"],
    }),
  }),
});

export const { useGetAllProductsQuery } = ishopApi;
