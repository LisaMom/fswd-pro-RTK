// action : addToCart and removeFromCart

import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { cartInfer } from "@/lib/cart/cart-type";

interface ItemInfer extends cartInfer {
    quantity: number;
    totalPrice: number;
}

type cartType = {
    totalAmount: number;
    totalQuantity: number;
    items: ItemInfer[];
}

// initailizeState
const initialState: cartType = {
    totalAmount: 0,
    totalQuantity: 0,
    items: []
}

export const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        // Add item or increment quantity if already in cart
        addToCart: (state, action: PayloadAction<cartInfer>) => {
            const newItem = action.payload;
            const existItem = state.items.find(
                (item: ItemInfer) => item.id === newItem.id
            );

            state.totalQuantity++;
            state.totalAmount += newItem.price;

            // check if the item is existing
            if (!existItem) {
                state.items.push({
                    id: newItem.id,
                    title: newItem.title,
                    image: newItem.image,
                    price: newItem.price,
                    category: newItem.category,
                    description: newItem.description,
                    quantity: 1,
                    totalPrice: newItem.price
                });
            } else {
                existItem.quantity++;
                existItem.totalPrice += newItem.price;
            }
        },

        // Decrement quantity by 1; remove item entirely when quantity reaches 0
        removeFromCart: (state, action: PayloadAction<number>) => {
            const id = action.payload;
            const existItem = state.items.find(
                (item: ItemInfer) => item.id === id
            );

            if (!existItem) return;

            state.totalQuantity--;
            state.totalAmount -= existItem.price;

            if (existItem.quantity === 1) {
                // Remove the item completely from the cart
                state.items = state.items.filter(
                    (item: ItemInfer) => item.id !== id
                );
            } else {
                existItem.quantity--;
                existItem.totalPrice -= existItem.price;
            }
        }
    }
})

export const {
    addToCart,
    removeFromCart
} = cartSlice.actions;

export default cartSlice.reducer;

