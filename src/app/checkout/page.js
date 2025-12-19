// src/app/checkout/page.js (FINAL - UI MATCHED)
"use client";

import { useCart } from "@/app/context/CartContext";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { getStrapiMedia } from "@/app/lib/api";

export default function CheckoutPage() {
  const { cart, subtotal } = useCart();
  const router = useRouter();
  
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'Pakistan'
  });

  const shippingCost = subtotal > 200 ? 0 : 20;
  const discount = 0; // You can add discount logic later
  const total = subtotal + shippingCost - discount;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✅ Order placed successfully! (Demo Mode)");
    // In production: Send order to backend, process payment
    router.push("/");
  };

  if (cart.length === 0) {
    router.push("/cart");
    return null;
  }

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen bg-[#Fdfbf8]">
      
      {/* Page Title */}
      <h1 className="text-5xl font-serif mb-16 text-black">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* LEFT SIDE - FORMS */}
        <div>
          <form onSubmit={handleSubmit} className="space-y-10">
            
            {/* CONTACT INFORMATION */}
            <div>
              <h2 className="text-base font-bold uppercase tracking-[0.2em] mb-6 text-gray-400">
                Contact Information
              </h2>
              <input
                type="email"
                name="email"
                placeholder="Email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full border-b-2 border-gray-300 py-3 outline-none focus:border-black transition bg-transparent text-gray-900 placeholder:text-gray-400"
              />
            </div>

            {/* SHIPPING ADDRESS */}
            <div>
              <h2 className="text-base font-bold uppercase tracking-[0.2em] mb-6 text-gray-400">
                Shipping Address
              </h2>
              
              <div className="space-y-6">
                {/* First & Last Name Row */}
                <div className="grid grid-cols-2 gap-6">
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    required
                    value={formData.firstName}
                    onChange={handleChange}
                    className="border-b-2 border-gray-300 py-3 outline-none focus:border-black transition bg-transparent text-gray-900 placeholder:text-gray-400"
                  />
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    required
                    value={formData.lastName}
                    onChange={handleChange}
                    className="border-b-2 border-gray-300 py-3 outline-none focus:border-black transition bg-transparent text-gray-900 placeholder:text-gray-400"
                  />
                </div>

                {/* Address */}
                <input
                  type="text"
                  name="address"
                  placeholder="Address"
                  required
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full border-b-2 border-gray-300 py-3 outline-none focus:border-black transition bg-transparent text-gray-900 placeholder:text-gray-400"
                />

                {/* City & Postal Code Row */}
                <div className="grid grid-cols-2 gap-6">
                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    required
                    value={formData.city}
                    onChange={handleChange}
                    className="border-b-2 border-gray-300 py-3 outline-none focus:border-black transition bg-transparent text-gray-900 placeholder:text-gray-400"
                  />
                  <input
                    type="text"
                    name="postalCode"
                    placeholder="Postal Code"
                    required
                    value={formData.postalCode}
                    onChange={handleChange}
                    className="border-b-2 border-gray-300 py-3 outline-none focus:border-black transition bg-transparent text-gray-900 placeholder:text-gray-400"
                  />
                </div>
              </div>
            </div>

            {/* PLACE ORDER BUTTON */}
            <button
              type="submit"
              className="w-full bg-black text-white py-5 uppercase tracking-[0.25em] text-xs font-bold hover:bg-gray-800 transition"
            >
              Place Order - ${total.toFixed(2)}
            </button>
          </form>
        </div>

        {/* RIGHT SIDE - ORDER SUMMARY */}
        <div className="lg:pl-12">
          <h2 className="text-base font-bold uppercase tracking-[0.2em] mb-8 text-gray-400">
            Order Summary
          </h2>

          {/* Product List */}
          <div className="space-y-6 mb-10">
            {cart.map((item) => (
              <div key={item.id} className="flex items-start gap-4">
                {/* Product Image */}
                <div className="w-20 h-24 bg-gray-100 flex-shrink-0 relative">
                  {item.image && (
                    <img
                      src={getStrapiMedia(item.image.url)}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                  {/* Quantity Badge */}
                  <span className="absolute -top-2 -right-2 bg-gray-600 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold">
                    {item.quantity}
                  </span>
                </div>

                {/* Product Details */}
                <div className="flex-1">
                  <h3 className="text-sm font-medium text-gray-900 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-500">
                    ${item.price} each
                  </p>
                </div>

                {/* Price */}
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 pt-6 space-y-4">
            
            {/* Subtotal */}
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-medium text-gray-900">
                ${subtotal.toFixed(2)}
              </span>
            </div>

            {/* Shipping */}
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Shipping</span>
              <span className="font-medium text-gray-900">
                {shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}
              </span>
            </div>

            {/* Total */}
            <div className="flex justify-between text-2xl font-serif pt-4 border-t border-gray-200">
              <span className="text-black">Total</span>
              <span className="font-bold text-black">
                ${total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
