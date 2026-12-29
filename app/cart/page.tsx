"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import NavBar from "../components/landingPage/NavBar/NavBar";
import {
  selectCartItems,
  selectCartTotal,
  updateQty,
  removeFromCart,
} from "../redux/features/cart/cartSlice";

const formatPrice = (p: number, c = "NGN") =>
  c === "NGN" ? `₦${p.toLocaleString("en-NG")}` : `${c} ${p.toLocaleString()}`;

export default function CartPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);

  return (
    <div className="min-h-screen bg-grayDark font-lexend">
      <NavBar />
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-2xl font-bold text-white mb-6">Your cart</h1>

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
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={`${item.id}-${item.size ?? ""}`}
                className="flex gap-4 p-3 sm:p-4 bg-white/[0.04] border border-white/10 rounded-xl"
              >
                <div className="relative w-20 h-24 sm:w-24 sm:h-28 flex-shrink-0 rounded-lg overflow-hidden bg-black/20">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-grow min-w-0">
                  <p className="text-white font-medium truncate">
                    {item.title}
                  </p>
                  <p className="text-white/50 text-xs truncate">
                    {item.sellerName}
                    {item.size ? ` · Size ${item.size}` : ""}
                  </p>
                  <p className="text-white font-bold mt-1">
                    {formatPrice(item.price, item.currency)}
                  </p>

                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex items-center border border-white/15 rounded-full">
                      <button
                        onClick={() =>
                          dispatch(
                            updateQty({
                              id: item.id,
                              size: item.size,
                              qty: item.qty - 1,
                            }),
                          )
                        }
                        className="w-8 h-8 text-white/70 hover:text-white"
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="w-6 text-center text-white text-sm">
                        {item.qty}
                      </span>
                      <button
                        onClick={() =>
                          dispatch(
                            updateQty({
                              id: item.id,
                              size: item.size,
                              qty: item.qty + 1,
                            }),
                          )
                        }
                        className="w-8 h-8 text-white/70 hover:text-white"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() =>
                        dispatch(
                          removeFromCart({ id: item.id, size: item.size }),
                        )
                      }
                      className="text-white/40 hover:text-red-400 text-xs"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <span className="text-white/60">Subtotal</span>
              <span className="text-white text-xl font-bold">
                {formatPrice(total)}
              </span>
            </div>

            <button
              onClick={() => router.push("/checkout")}
              className="w-full py-3 rounded-full bg-burgundy-600 hover:bg-burgundy-700 text-white font-semibold transition-colors"
            >
              Proceed to checkout
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
