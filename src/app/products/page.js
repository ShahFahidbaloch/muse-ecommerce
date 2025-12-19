// src/app/products/page.js (IMPROVED)
import { fetchAPI, getStrapiMedia } from '@/app/lib/api';
import Link from 'next/link';
import { Suspense } from 'react';
import Loading from '../components/Loading';

export const metadata = {
  title: 'New Arrivals - Muse',
  description: 'Discover our latest collection of timeless fashion pieces',
};

async function ProductsGrid() {
  const response = await fetchAPI('/products?populate=*');
  const products = response?.data || [];

  if (!products || products.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 text-lg">No products available at the moment.</p>
        <Link href="/" className="text-black underline mt-4 inline-block">Return to Home</Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
      {products.map((product) => (
        <div key={product.id} className="group cursor-pointer">
          <div className="relative overflow-hidden w-full aspect-[3/4] mb-4 bg-gray-100">
            {product.image && (
              <Link href={`/products/${product.slug}`}>
                <img 
                  src={getStrapiMedia(product.image.url)} 
                  alt={product.title} 
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                  loading="lazy"
                />
              </Link>
            )}
          </div>

          <div className="flex flex-col space-y-1">
            <span className="text-xs text-gray-400 uppercase tracking-widest">Muse Collection</span>
            <div className="flex justify-between items-baseline">
              <Link href={`/products/${product.slug}`}>
                <h3 className="text-lg font-medium text-black group-hover:underline underline-offset-4 decoration-1 transition">
                  {product.title}
                </h3>
              </Link>
              <span className="text-sm font-bold text-gray-900">${product.price}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen bg-[#Fdfbf8] text-gray-900">
      <h1 className="text-4xl font-serif mb-12 text-center tracking-tight text-black">New Arrivals</h1>
      <Suspense fallback={<Loading />}>
        <ProductsGrid />
      </Suspense>
    </div>
  );
}
