"use client";

import { useState } from "react";
import Link from "next/link";
import { useSelector, useDispatch } from "react-redux";
import NavBar from "../components/landingPage/NavBar/NavBar";
import {
  selectCartItems,
  selectCartTotal,
  clearCart,
} from "../redux/features/cart/cartSlice";

const formatPrice = (p: number, c = "NGN") =>
  c === "NGN" ? `₦${p.toLocaleString("en-NG")}` : `${c} ${p.toLocaleString()}`;

export default function CheckoutPage() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
  });
  const [placed, setPlaced] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulated — no payment, no server order. Clears the cart and confirms.
    setPlaced(true);
    dispatch(clearCart());
  };

  if (placed) {
    return (
      <div className="min-h-screen bg-grayDark font-lexend">
        <NavBar />
        <section className="max-w-lg mx-auto px-4 py-20 text-center">
          <div className="mx-auto mb-5 w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 text-3xl">
            ✓
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Order placed</h1>
          <p className="text-white/60 mb-2">
            Thanks{form.name ? `, ${form.name.split(" ")[0]}` : ""} — your order
            is confirmed and the sellers have been notified.
          </p>
          <p className="text-white/30 text-xs mb-8">
            Demo checkout — no payment was taken.
          </p>
          <Link
            href="/dashboard"
            className="px-6 py-3 bg-burgundy-600 hover:bg-burgundy-700 text-white rounded-full text-sm"
          >
            Keep browsing
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-grayDark font-lexend">
      <NavBar />
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-2xl font-bold text-white mb-6">Checkout</h1>

        {items.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-white/60 mb-6">Your cart is empty.</p>
            <Link
              href="/dashboard"
              className="px-5 py-2.5 bg-burgundy-600 hover:bg-burgundy-700 text-white rounded-full text-sm"
            >
              Browse looks
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Delivery form */}
            <form onSubmit={handlePlaceOrder} className="space-y-4 order-2 lg:order-1">
              <h2 className="text-white font-semibold">Delivery details</h2>
              {[
                { name: "name", placeholder: "Full name", type: "text" },
                { name: "phone", placeholder: "Phone number", type: "tel" },
                { name: "address", placeholder: "Delivery address", type: "text" },
                { name: "city", placeholder: "City", type: "text" },
              ].map((f) => (
                <input
                  key={f.name}
                  name={f.name}
                  type={f.type}
                  required
                  placeholder={f.placeholder}
                  value={(form as Record<string, string>)[f.name]}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-white/[0.04] border border-white/15 text-white placeholder-white/40 focus:border-burgundy-500 outline-none"
                />
              ))}
              <button
                type="submit"
                className="w-full py-3 rounded-full bg-burgundy-600 hover:bg-burgundy-700 text-white font-semibold transition-colors"
              >
                Place order · {formatPrice(total)}
              </button>
              <p className="text-white/30 text-xs text-center">
                Demo checkout — no real payment is processed.
              </p>
            </form>

            {/* Order summary */}
            <div className="order-1 lg:order-2 space-y-3 bg-white/[0.03] border border-white/10 rounded-xl p-4 h-fit">
              <h2 className="text-white font-semibold mb-2">Order summary</h2>
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.size ?? ""}`}
                  className="flex justify-between gap-3 text-sm"
                >
                  <span className="text-white/70 truncate">
                    {item.qty}× {item.title}
                    {item.size ? ` (${item.size})` : ""}
                  </span>
                  <span className="text-white whitespace-nowrap">
                    {formatPrice(item.price * item.qty, item.currency)}
                  </span>
                </div>
              ))}
              <div className="flex justify-between pt-3 border-t border-white/10">
                <span className="text-white/60">Total</span>
                <span className="text-white font-bold">
                  {formatPrice(total)}
                </span>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
