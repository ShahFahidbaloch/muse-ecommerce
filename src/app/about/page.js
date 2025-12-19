// src/app/about/page.js
export default function AboutPage() {
  return (
    <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto text-center">
      <span className="text-xs font-bold tracking-widest text-gray-400 uppercase">Our Story</span>
      {/* Heading "Journal" hai taake Menu se match kare */}
      <h1 className="text-5xl font-serif mt-4 mb-8">The Journal</h1>
      <p className="text-gray-600 text-lg leading-relaxed">
        Muse was founded on the belief that style should be effortless. 
        We document our journey, inspirations, and the sustainable practices 
        behind our collections here.
      </p>
    </div>
  );
}