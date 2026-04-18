function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center px-10 py-32 border-b border-gray-800">
      <p className="text-sm tracking-widest text-gray-500 uppercase mb-4">New Collection 2026</p>
      <h2 className="text-6xl font-bold tracking-tight mb-6 leading-tight">
        Dress to <span className="text-white underline underline-offset-8">Impress</span>
      </h2>
      <p className="text-gray-400 text-lg max-w-xl mb-10">
        Discover the latest trends in modern fashion. Minimalist designs crafted for those who dare to stand out.
      </p>
      <div className="flex gap-4">
        <button className="bg-white text-black px-8 py-3 text-sm font-semibold uppercase tracking-widest hover:bg-gray-200 transition">
          Shop Now
        </button>
        <button className="border border-gray-600 text-white px-8 py-3 text-sm font-semibold uppercase tracking-widest hover:border-white transition">
          Explore
        </button>
      </div>
    </section>
  )
}

export default Hero