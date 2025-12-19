// src/components/AddToCartButton.js
"use client"; 

import { useCart } from "@/app/context/CartContext"; 
import { useState } from "react";

export default function AddToCartButton({ product }) {
  const { addToCart } = useCart(); 
  const [isAdded, setIsAdded] = useState(false);

  const handleClick = () => {
    addToCart(product);
    setIsAdded(true);
    setTimeout(() => { setIsAdded(false); }, 2000);
  };

  return (
    <button
      onClick={handleClick}
      disabled={isAdded}
      // FIX: Changed default style to "bg-black text-white" (Logic flipped)
      className={` cursor-pointer w-full md:w-auto py-4 px-12 uppercase tracking-widest text-xs font-bold transition transform 
        ${isAdded 
          ? "bg-green-600 text-white scale-100 cursor-default" 
          : "bg-black text-white hover:bg-gray-800 hover:-translate-y-1" // <--- CHANGED HERE
        }`}
    >
      {isAdded ? "Added to Cart ✓" : "Add to Cart"}
    </button>
  );
}