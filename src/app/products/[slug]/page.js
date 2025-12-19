// src/app/products/[slug]/page.js
import { fetchAPI, getStrapiMedia } from '@/app/lib/api';
import AddToCartButton from '@/app/components/AddToCartButton';

export default async function ProductDetail({ params }) {
  const { slug } = await params;
  const response = await fetchAPI(`/products?filters[slug][$eq]=${slug}&populate=*`);
  const product = response?.data?.[0];

  if (!product) return <div className="pt-40 text-center text-black">Product not found.</div>;

  return (
    // FIX: Light Background & Black Text
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen bg-[#Fdfbf8] text-gray-900">
      
      {/* Back Button */}
      <a href="/products" className="text-sm text-gray-500 hover:text-black mb-8 block">← Back to Collection</a>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">

        {/* --- LEFT: IMAGE (Light Grey Background) --- */}
        <div className="bg-gray-100 w-full h-110 aspect-[3/4] relative overflow-hidden flex items-center justify-center">
             {product.image && (
                  <img
                    src={getStrapiMedia(product.image.url)}
                    alt={product.title}
                    className="w-full h-full object-cover "
                  />
               )}
        </div>

        {/* --- RIGHT: DETAILS (Black Text) --- */}
        <div className="flex flex-col justify-center sticky top-32 h-fit">
          <span className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-4">New Season</span>
          
          <h1 className="text-4xl md:text-5xl font-serif mb-6 leading-tight text-black">{product.title}</h1>
          <p className="text-2xl font-medium mb-8 text-black">${product.price}</p>

          <div className="prose text-gray-600 mb-10 leading-relaxed max-w-md">
            {product.description?.map((block, index) => (
                <p key={index}>
                    {block.children?.map(child => child.text).join('')}
                </p>
            ))}
          </div>

          <AddToCartButton product={product} />

          <div className="mt-8 border-t border-gray-200 pt-6 space-y-2">
            <p className="text-xs text-gray-500 uppercase tracking-widest">Details</p>
            <p className="text-sm text-gray-600">Standard Fit • 100% Sustainable Material • Imported</p>
          </div>
        </div>
      </div>
    </div>
  );
}