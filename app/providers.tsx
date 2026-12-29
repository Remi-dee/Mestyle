"use client";

import { ReactNode, useEffect } from "react";
import { Provider, useDispatch } from "react-redux";
import { store } from "./redux/store";
import { hydrateCart } from "./redux/features/cart/cartSlice";
import { ThemeProvider } from "@/app/composables/provider";

// Rehydrate the cart from localStorage after mount (keeps SSR output empty so
// there's no hydration mismatch on the cart badge).
function CartHydrator() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(hydrateCart());
  }, [dispatch]);
  return null;
}

// Client-side providers, split out so the root layout can stay a server
// component (required for Next's `metadata` / `viewport` exports).
export default function Providers({ children }: { children: ReactNode }) {
  return (
    <Provider store={store}>
      <ThemeProvider enableSystem={true} attribute="class">
        <CartHydrator />
        {children}
      </ThemeProvider>
    </Provider>
  );
}
