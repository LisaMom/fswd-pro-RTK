
"use client"
import { addToCart, removeFromCart } from '@/redux/features/cart/cartSlice';
import { useAppDispatch, useAppSelector } from '@/redux/hook'
import React from 'react'

export default function ProductCartListComponent() {
    const cart = useAppSelector(state => state.cart);
    const dispatch = useAppDispatch();

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">

            {/* ── Header ── */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                <h2 className="text-base font-bold text-gray-900">Your Cart</h2>
                <span className="text-xs font-semibold bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">
                    {cart.totalQuantity} item{cart.totalQuantity !== 1 ? 's' : ''}
                </span>
            </div>

            {cart.items.length === 0 ? (
                /* ── Empty state ── */
                <div className="flex flex-col items-center justify-center py-16 text-center px-6">
                    <svg className="w-12 h-12 text-gray-200 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                            d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                    </svg>
                    <p className="text-sm font-medium text-gray-400">Your cart is empty</p>
                    <p className="text-xs text-gray-300 mt-1">Add some products to get started</p>
                </div>
            ) : (
                <>
                    {/* ── Cart items ── */}
                    <ul className="divide-y divide-gray-100 max-h-72 overflow-y-auto">
                        {cart.items.map((item) => (
                            <li key={item.id} className="flex items-center gap-3 px-5 py-3">
                                {/* Thumbnail */}
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-14 h-14 rounded-lg object-cover border border-gray-100 shrink-0"
                                />

                                {/* Info */}
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs font-semibold text-gray-800 leading-snug line-clamp-2">
                                        {item.title}
                                    </p>
                                    <p className="text-[10px] text-gray-400 uppercase tracking-wide mt-0.5">
                                        {item.category}
                                    </p>
                                    <p className="text-xs font-bold text-gray-900 mt-1">
                                        ${item.price.toFixed(2)}
                                        <span className="text-gray-400 font-normal"> × {item.quantity}</span>
                                        <span className="text-gray-700"> = ${item.totalPrice.toFixed(2)}</span>
                                    </p>
                                </div>

                                {/* Quantity stepper */}
                                <div className="flex items-center gap-1.5 shrink-0">
                                    <button
                                        onClick={() => dispatch(removeFromCart(item.id))}
                                        className="w-7 h-7 rounded-lg border border-gray-200 bg-gray-50 hover:bg-red-50 hover:border-red-200 hover:text-red-500 text-gray-500 font-bold text-base flex items-center justify-center transition-all duration-150"
                                        aria-label="Remove one"
                                    >
                                        −
                                    </button>
                                    <span className="w-5 text-center text-sm font-semibold text-gray-800">
                                        {item.quantity}
                                    </span>
                                    <button
                                        onClick={() => dispatch(addToCart(item))}
                                        className="w-7 h-7 rounded-lg border border-gray-200 bg-gray-50 hover:bg-green-50 hover:border-green-200 hover:text-green-600 text-gray-500 font-bold text-base flex items-center justify-center transition-all duration-150"
                                        aria-label="Add one"
                                    >
                                        +
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>

                    {/* ── Coupon ── */}
                    <div className="px-5 py-4 border-t border-gray-100">
                        <p className="text-xs font-semibold text-gray-700 mb-1.5">Apply Coupon</p>
                        <div className="flex gap-2">
                            <input
                                id="coupon"
                                type="text"
                                placeholder="Promo code"
                                aria-label="Coupon code"
                                className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-800 placeholder-gray-300 outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition"
                            />
                            <button className="bg-gray-900 hover:bg-gray-700 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors duration-200">
                                Apply
                            </button>
                        </div>
                        <p id="msg" role="status" className="text-[10px] mt-1.5 text-green-600 h-3" />
                    </div>

                    {/* ── Price summary ── */}
                    <div className="px-5 pb-5 border-t border-gray-100">
                        <p className="text-xs font-semibold text-gray-700 mt-4 mb-3">Price Details</p>

                        <div className="flex flex-col gap-2.5 text-xs">
                            <div className="flex justify-between text-gray-500">
                                <span>Subtotal</span>
                                <span className="text-gray-800 font-medium">${cart.totalAmount.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-500">
                                <span>Tax <span className="text-gray-400">(10%)</span></span>
                                <span className="text-gray-800 font-medium">+${(cart.totalAmount * 0.1).toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-500">
                                <span>Shipping</span>
                                <span className="text-green-600 font-medium">Free</span>
                            </div>
                        </div>

                        <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-100">
                            <span className="text-sm font-bold text-gray-900">Total</span>
                            <span className="text-sm font-extrabold text-gray-900">
                                ${(cart.totalAmount * 1.1).toFixed(2)}
                            </span>
                        </div>

                        <button className="mt-4 w-full bg-gray-900 hover:bg-gray-700 active:scale-95 text-white text-sm font-semibold py-3 rounded-xl transition-all duration-200">
                            Confirm Payment
                        </button>
                    </div>
                </>
            )}
        </div>
    )
}

