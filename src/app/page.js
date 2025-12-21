import Link from "next/link";
import { fetchAPI, getStrapiMedia } from "@/app/lib/api"; // Path fixed based on your screenshot
import AddToCartButton from "@/app/components/AddToCartButton"; // Button Import kiya
import Image from "next/image";

export default async function Home() {
  // 1. Strapi se Data mangwana (Limit 4 items)
  const response = await fetchAPI("/products?populate=*&pagination[limit]=4");
  const products = response?.data || [];

  return (
    <main className="min-h-screen bg-[#Fdfbf8] text-[#1a1a1a] font-sans">
      {/* --- HERO SECTION --- */}
      <header className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="order-2 md:order-1 flex flex-col items-start space-y-6">
            <span className="text-xs font-bold tracking-[0.2em] text-gray-500 uppercase">
              Spring / Summer 2025
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-medium leading-[1.1]">
              Timeless <br />{" "}
              <span className="italic text-gray-400">Elegance</span>
            </h1>
            <p className="text-gray-600 max-w-md leading-relaxed">
              Discover the new collection defined by modern silhouettes and
              refined fabrics. Designed for the contemporary muse.
            </p>
            <Link
              href="/products"
              className="mt-4 px-8 py-4 bg-[#1a1a1a] text-white text-sm font-bold tracking-widest hover:bg-gray-800 transition transform hover:translate-y-[-2px]"
            >
              SHOP COLLECTION
            </Link>
          </div>

          {/* Hero Image */}
          <div className="order-1 md:order-2 relative h-[500px] md:h-[650px] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=2073&auto=format&fit=crop"
              alt="Hero Fashion"
              width={2073}
              height={1000}
              className="w-full h-full object-cover object-top hover:scale-105 transition duration-[1.5s] ease-out"
            />
          </div>
        </div>
      </header>

      {/* --- LATEST ARRIVALS (Strapi Data) --- */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-3xl font-serif">Latest Arrivals</h2>
          <Link
            href="/products"
            className="text-sm font-bold underline underline-offset-4 hover:text-gray-600"
          >
            View All
          </Link>
        </div>

        {/* Dynamic Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {products.map((product) => (
            <div key={product.id} className="group flex flex-col h-full">
              {/* 1. Image (Clickable -> Goes to Details) */}
              <div className="relative overflow-hidden w-full aspect-[3/4] mb-4 bg-gray-100">
                {product.image && (
                  <Link href={`/products/${product.slug}`}>
                    <Image
                      src={getStrapiMedia(product.image.url)}
                      alt={product.title}
                      width={400}
                      height={533}
                      className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                  </Link>
                )}
              </div>

              {/* 2. Product Info */}
              <div className="flex flex-col space-y-1 mb-4">
                <span className="text-xs text-gray-400 uppercase tracking-widest">
                  Muse Collection
                </span>
                <div className="flex justify-between items-baseline">
                  <Link href={`/products/${product.slug}`}>
                    <h3 className="text-lg font-medium group-hover:underline decoration-1 underline-offset-4 transition">
                      {product.title}
                    </h3>
                  </Link>
                  <span className="text-sm font-bold text-gray-900">
                    ${product.price}
                  </span>
                </div>
              </div>

              {/* 3. Add to Cart Button (Bottom of card) */}
              <div className="mt-auto ">
                <AddToCartButton className="cursor-pointer" product={product} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- BANNER SECTION --- */}
      <section className="relative w-full h-[60vh] bg-gray-900 flex items-center justify-center my-20 overflow-hidden">
        <Image
          alt="Banner Image"
          src="https://cdn.vectorstock.com/i/500p/57/56/shopping-cart-banner-online-store-vector-42935756.jpg"
          width={1920}
          height={800}
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />

        <div className="relative z-10 text-center text-white px-4">
          <h2 className="text-4xl md:text-6xl font-serif mb-6">
            The Minimalist Edit
          </h2>
          <Link
            href="/products"
            className="inline-block border-b-2 border-white pb-1 text-lg hover:text-gray-300 hover:border-gray-300 transition"
          >
            Explore the Campaign
          </Link>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-white border-t border-gray-100 py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <Link href="/" className="text-2xl font-serif font-bold">
              MUSE.
            </Link>
            <p className="mt-4 text-gray-500 max-w-xs text-sm leading-relaxed">
              We create timeless essentials for the modern wardrobe.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-6">
              Shop
            </h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li>
                <Link href="/products" className="hover:text-black">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-black">
                  New Arrivals
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-6">
              Company
            </h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li>
                <Link href="/about" className="hover:text-black">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-black">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </main>
  );
}
