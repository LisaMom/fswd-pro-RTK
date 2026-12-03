
import { configureStore } from "@reduxjs/toolkit";
import { ishopApi } from "./service/ishop";

export const store = configureStore({
  reducer: {
    [ishopApi.reducerPath]: ishopApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(ishopApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
