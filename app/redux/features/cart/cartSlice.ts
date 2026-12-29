import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface CartItem {
  id: string;
  title: string;
  image: string;
  price: number;
  currency: string;
  sellerName: string;
  size?: string;
  qty: number;
}

interface CartState {
  items: CartItem[];
}

const STORAGE_KEY = "mestyle_cart";

// Cart is client-side only — checkout is simulated for the demo, so there is no
// server-side order/cart. Persisted to localStorage so it survives refreshes.
const loadCart = (): CartItem[] => {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
};

const persist = (items: CartItem[]) => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    /* ignore quota / private-mode errors */
  }
};

const initialState: CartState = { items: [] };

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // Called once on the client after mount to rehydrate from localStorage.
    hydrateCart: (state) => {
      state.items = loadCart();
    },
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const incoming = action.payload;
      const existing = state.items.find(
        (i) => i.id === incoming.id && i.size === incoming.size,
      );
      if (existing) {
        existing.qty += incoming.qty;
      } else {
        state.items.push(incoming);
      }
      persist(state.items);
    },
    removeFromCart: (
      state,
      action: PayloadAction<{ id: string; size?: string }>,
    ) => {
      state.items = state.items.filter(
        (i) => !(i.id === action.payload.id && i.size === action.payload.size),
      );
      persist(state.items);
    },
    updateQty: (
      state,
      action: PayloadAction<{ id: string; size?: string; qty: number }>,
    ) => {
      const item = state.items.find(
        (i) => i.id === action.payload.id && i.size === action.payload.size,
      );
      if (item) {
        item.qty = Math.max(1, action.payload.qty);
        persist(state.items);
      }
    },
    clearCart: (state) => {
      state.items = [];
      persist(state.items);
    },
  },
});

export const { hydrateCart, addToCart, removeFromCart, updateQty, clearCart } =
  cartSlice.actions;

export const selectCartItems = (s: { cart: CartState }) => s.cart.items;
export const selectCartCount = (s: { cart: CartState }) =>
  s.cart.items.reduce((n, i) => n + i.qty, 0);
export const selectCartTotal = (s: { cart: CartState }) =>
  s.cart.items.reduce((sum, i) => sum + i.price * i.qty, 0);

export default cartSlice.reducer;
