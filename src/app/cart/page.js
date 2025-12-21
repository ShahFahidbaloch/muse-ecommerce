// src/app/cart/page.js
"use client";

import { useCart } from "@/app/context/CartContext";
import Link from "next/link";
import { getStrapiMedia } from "@/app/lib/api";
import Image from "next/image";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, subtotal } = useCart();

  // Calculations
  const shippingCost = subtotal > 200 ? 0 : 20;
  const discount = subtotal > 500 ? 50 : 0;
  const total = subtotal + shippingCost - discount;

  // --- SCENARIO 1: EMPTY CART ---
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#Fdfbf8] flex flex-col items-center justify-center pt-20 px-4 text-center">
        <h1 className="text-4xl font-serif mb-6 text-gray-900">
          Your Cart is Empty
        </h1>
        <p className="text-gray-500 mb-8">
          Looks like you have not added anything to your bag yet.
        </p>

        {/* Call to Action: Go back to Products */}
        <Link
          href="/products"
          className="bg-black text-white py-4 px-10 uppercase tracking-widest text-xs font-bold hover:bg-gray-800 transition transform hover:-translate-y-1"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  // --- SCENARIO 2: ACTIVE CART ---
  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen bg-[#Fdfbf8] text-gray-900">
      {/* Back Navigation */}
      <div className="mb-10">
        <Link
          href="/products"
          className="text-sm text-gray-500 hover:text-black flex items-center gap-2 transition"
        >
          <span>←</span> Continue Shopping
        </Link>
      </div>

      <h1 className="text-4xl font-serif mb-12 tracking-tight">
        Shopping Cart
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* --- LEFT: CART ITEMS LIST --- */}
        <div className="lg:col-span-2 space-y-8 border rounded-3xl border-gray-800 p-10">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex gap-6 border-b border-gray-200 pb-8"
            >
              {/* Image */}
              <div className="w-28 h-36 bg-gray-100 relative shrink-0 p-2">
                {item.image && (
                  <Image
                    src={getStrapiMedia(item.image.url)}
                    alt={item.title}
                    width={112}
                    height={144}
                    className="w-full h-full object-cover p-2"
                    loading="lazy"
                  />
                )}
              </div>

              {/* Details */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="text-lg font-medium font-serif">
                      {item.title}
                    </h3>
                    <p className="font-bold text-lg">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    ${item.price} each
                  </p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center border border-gray-300">
                    <button
                      onClick={() => updateQuantity(item.id, "decrease")}
                      className="px-4 py-2 hover:bg-gray-100 text-gray-600"
                    >
                      -
                    </button>
                    <span className="px-4 py-2 text-sm font-medium w-10 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, "increase")}
                      className="px-4 py-2 hover:bg-gray-100 text-gray-600"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-xs text-red-500 hover:text-red-700 underline uppercase tracking-widest ml-auto"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* --- RIGHT: ORDER SUMMARY (Sticky Card) --- */}
        <div className="h-fit">
          <div className="bg-white p-8 rounded-none border border-gray-100 shadow-sm sticky top-32">
            <h2 className="text-lg font-bold uppercase tracking-widest mb-6 border-b border-gray-100 pb-4">
              Order Summary
            </h2>

            <div className="space-y-4 text-sm mb-6">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Shipping</span>
                <span className="font-medium">
                  {shippingCost === 0 ? "Free" : `$${shippingCost}`}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-700 bg-green-50 p-2 rounded">
                  <span>Discount applied</span>
                  <span>-${discount}</span>
                </div>
              )}
            </div>

            <div className="flex justify-between text-xl font-bold mb-8 pt-4 border-t border-gray-100 font-serif">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <Link
              href="/checkout"
              className="block w-full bg-black text-white py-4 uppercase tracking-widest text-xs font-bold hover:bg-gray-800 transition transform hover:-translate-y-1 shadow-lg text-center"
            >
              Proceed to Checkout
            </Link>

            <p className="text-[10px] text-gray-400 text-center mt-4">
              Secure Checkout - Taxes calculated at next step
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
