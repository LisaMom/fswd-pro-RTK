
import { useGetAllProductsQuery } from '@/redux/service/ishop';
import React from 'react'

interface Product {
    id: number;
    name: string;
    price: number;
    image: string;
}

interface ProductsResponse {
    products: Product[];
}
export default function ProductCardComponent() {
    const {
        data, 
        isLoading,
        isError,
        error
    } = useGetAllProductsQuery({limit: 5, skip: 1});

    if(isLoading) return <div>Loading...</div>
    if(isError) return <div>Error: {error.toString()}</div>
  return (
    <div>
        {data?.products.map(({ id, name, price, image }: Product) => (
            <div key={id} className="border border-gray-200 rounded-xl p-4 bg-white">
                <img src={image} alt={name} className="w-full h-48 object-cover" />
                <h3 className="text-lg font-bold mt-2">{name}</h3>
                <p className="text-gray-600">${price.toFixed(2)}</p>
            </div>
        ))}
    </div>
  )
}
