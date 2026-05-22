export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-zinc-800">
        <span className="text-2xl font-bold tracking-tight">VAULT</span>
        <div className="flex items-center gap-6">
          <a href="/browse" className="text-sm text-zinc-400 hover:text-white transition">Browse</a>
          <a href="/sell" className="text-sm text-zinc-400 hover:text-white transition">Sell</a>
          <a href="/login" className="text-sm text-zinc-400 hover:text-white transition">Log in</a>
          <a href="/signup" className="text-sm bg-white text-black px-4 py-2 rounded-full font-medium hover:bg-zinc-200 transition">Sign up</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-32">
        <h1 className="text-6xl font-bold tracking-tight max-w-3xl leading-tight">
          The marketplace for serious collectors.
        </h1>
        <p className="mt-6 text-xl text-zinc-400 max-w-xl">
          Buy and sell authenticated jerseys, hats, and tees. Every item graded. Every seller verified.
        </p>
        <div className="flex gap-4 mt-10">
          <a href="/browse" className="bg-white text-black px-8 py-3 rounded-full font-semibold text-sm hover:bg-zinc-200 transition">
            Browse now
          </a>
          <a href="/sell" className="border border-zinc-700 text-white px-8 py-3 rounded-full font-semibold text-sm hover:border-zinc-400 transition">
            Start selling
          </a>
        </div>
      </section>

      {/* Categories */}
      <section className="px-8 py-16 border-t border-zinc-800">
        <h2 className="text-2xl font-bold mb-8">Shop by category</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-zinc-900 rounded-2xl p-8 hover:bg-zinc-800 transition cursor-pointer">
            <div className="text-4xl mb-4">🏈</div>
            <div className="font-semibold text-lg">Jerseys</div>
            <div className="text-zinc-400 text-sm mt-1">NFL, NBA, MLB, NHL & more</div>
          </div>
          <div className="bg-zinc-900 rounded-2xl p-8 hover:bg-zinc-800 transition cursor-pointer">
            <div className="text-4xl mb-4">🧢</div>
            <div className="font-semibold text-lg">Hats</div>
            <div className="text-zinc-400 text-sm mt-1">Snapbacks, fitted, vintage</div>
          </div>
          <div className="bg-zinc-900 rounded-2xl p-8 hover:bg-zinc-800 transition cursor-pointer">
            <div className="text-4xl mb-4">👕</div>
            <div className="font-semibold text-lg">T-Shirts</div>
            <div className="text-zinc-400 text-sm mt-1">Vintage tees, band tees, fan gear</div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="px-8 py-16 border-t border-zinc-800">
        <div className="grid grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold">100%</div>
            <div className="text-zinc-400 text-sm mt-2">Condition graded listings</div>
          </div>
          <div>
            <div className="text-3xl font-bold">Verified</div>
            <div className="text-zinc-400 text-sm mt-2">Sellers only</div>
          </div>
          <div>
            <div className="text-3xl font-bold">Secure</div>
            <div className="text-zinc-400 text-sm mt-2">Payments via Stripe</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-8 py-8 border-t border-zinc-800 text-zinc-500 text-sm flex justify-between">
        <span>© 2025 Vault. All rights reserved.</span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition">About</a>
          <a href="#" className="hover:text-white transition">Contact</a>
          <a href="#" className="hover:text-white transition">Terms</a>
        </div>
      </footer>
    </main>
  )
}