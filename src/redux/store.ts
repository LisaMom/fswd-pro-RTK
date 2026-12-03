import { configureStore } from "@reduxjs/toolkit";
import { counterSlice } from "./features/couter/counterSlice";
import { cartSlice } from "./features/cart/cartSlice";
import { ishopApi } from "./service/ishop";

export const makeStore = () => {
  return configureStore({
    reducer: {
      [counterSlice.reducerPath]: counterSlice.reducer,
      [cartSlice.reducerPath]: cartSlice.reducer,
      [ishopApi.reducerPath]: ishopApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(ishopApi.middleware),
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
