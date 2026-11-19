"use client"

import { addToCart } from '@/redux/features/cart/cartSlice';
import { useAppDispatch } from '@/redux/hook';
import { mockCartItems } from '@/lib/cart/cart-type';

export default function ProductCartComponent() {
  const dispatch = useAppDispatch();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
      {mockCartItems.map((item) => {
        const { title, image, description, price, category } = item;

        return (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-300 flex flex-col"
          >
            {/* Product image */}
            <div className="relative overflow-hidden">
              <img
                src={image}
                alt={title}
                className="h-52 w-full object-cover hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-2 left-2 bg-white/90 text-gray-500 uppercase text-[10px] font-semibold tracking-wider px-2 py-0.5 rounded-full border border-gray-200">
                {category}
              </span>
            </div>

            {/* Product info */}
            <div className="flex flex-col flex-1 p-4 gap-2">
              <p className="text-sm font-bold text-gray-900 leading-snug line-clamp-2">
                {title}
              </p>

              <p className="text-xs text-gray-400 line-clamp-2 flex-1">
                {description}
              </p>

              <div className="flex items-center justify-between mt-2">
                <span className="text-base font-extrabold text-gray-900">
                  ${price.toFixed(2)}
                </span>

                <button
                  type="button"
                  onClick={() => dispatch(addToCart(item))}
                  className="flex items-center gap-1.5 bg-gray-900 hover:bg-gray-700 active:scale-95 text-white text-xs font-semibold px-3 py-2 rounded-lg transition-all duration-200"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={14}
                    height={14}
                    fill="currentColor"
                    viewBox="0 0 16 16"
                  >
                    <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-3.5zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5z" />
                  </svg>
                  Add to cart
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

