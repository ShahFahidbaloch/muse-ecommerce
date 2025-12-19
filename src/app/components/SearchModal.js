// src/app/components/SearchModal.js
"use client";

import { useState, useEffect } from 'react';
import { fetchAPI, getStrapiMedia } from '@/app/lib/api';
import Link from 'next/link';

export default function SearchModal({ isOpen, onClose }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }

    const searchProducts = async () => {
      setIsSearching(true);
      const response = await fetchAPI(
        `/products?filters[title][$containsi]=${searchQuery}&populate=*`
      );
      setResults(response?.data || []);
      setIsSearching(false);
    };

    const debounce = setTimeout(searchProducts, 500);
    return () => clearTimeout(debounce);
  }, [searchQuery]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-[120] flex items-start justify-center pt-20">
      <div className="bg-white w-full max-w-2xl mx-4 rounded-lg shadow-2xl">
        {/* Search Header */}
        <div className="border-b border-gray-200 p-6 flex items-center gap-4">
          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
          <input
            type="text"
            autoFocus
            placeholder="Search for products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 text-lg outline-none text-black"
          />
          <button onClick={onClose} className="text-black-400 hover:text-black">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        {/* Search Results */}
        <div className="max-h-96 overflow-y-auto p-4">
          {isSearching ? (
            <p className="text-center text-gray-500 py-8">Searching...</p>
          ) : results.length > 0 ? (
            <div className="space-y-4">
              {results.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  onClick={onClose}
                  className="flex gap-4 p-3 hover:bg-gray-50 rounded-lg transition text-black"
                >
                  {product.image && (
                    <img
                      src={getStrapiMedia(product.image.url)}
                      alt={product.title}
                      className="w-16 h-20 object-cover bg-gray-100"
                    />
                  )}
                  <div className="flex-1">
                    <h3 className="font-medium">{product.title}</h3>
                    <p className="text-sm text-gray-500">${product.price}</p>
                  </div>
                </Link>
              ))}
            </div>
          ) : searchQuery ? (
            <p className="text-center text-gray-500 py-8">No products found</p>
          ) : (
            <p className="text-center text-gray-400 py-8">Start typing to search...</p>
          )}
        </div>
      </div>
    </div>
  );
}
