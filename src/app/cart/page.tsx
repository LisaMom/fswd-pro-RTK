
import ProductCartComponent from '@/components/cart/ProductCartComponent'
import ProductCartListComponent from '@/components/cart/ProductCartListComponent'

export default function CartPage() {
  return (
    <main className="min-h-screen bg-gray-100">
      {/* Page Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <h1 className="text-xl font-bold text-gray-900 tracking-tight">🛍 Shop</h1>
      </div>

      {/* Two-column layout */}
      <div className="max-w-screen-xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 items-start">
        {/* Left — Product catalogue */}
        <ProductCartComponent />

        {/* Right — Cart panel (sticky) */}
        <div className="lg:sticky lg:top-8">
          <ProductCartListComponent />
        </div>
      </div>
    </main>
  )
}
