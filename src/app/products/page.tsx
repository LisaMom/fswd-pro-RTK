

import ProductCardComponent from "@/components/ishop/ProductCardComponent";
import ProductTable from "@/components/products/product-table";

export default function ProductsPage() {
  return (
    <main className="container mx-auto space-y-6 py-10">

      <div>
        <h1 className="text-3xl font-bold">
          Products
        </h1>
        <p className="text-muted-foreground mt-2">
           <ProductCardComponent/>
        </p>

    </div>

    </main>
  );
}
