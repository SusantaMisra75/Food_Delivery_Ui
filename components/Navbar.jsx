export default function Navbar({ count, query, setQuery }) {
  return (
    <div className="sticky top-0 z-10 bg-white shadow-sm border-b">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center">

        {/* Left - Logo */}
        <div className="flex items-center gap-2">
          <div className="bg-orange-500 text-white px-3 py-2 rounded-lg font-bold">
            🍔 Foodie
          </div>
          <span className="hidden sm:block text-sm text-gray-500">
            Delivering Happiness
          </span>
        </div>

        {/* Right Section */}
        <div className="ml-auto flex items-center gap-4">

          {/* Search Bar */}
          <div className="relative">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-44 sm:w-64 rounded-full border px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-400"
              placeholder="Search food..."
            />
          </div>

          {/* Cart */}
          <div className="relative">
            <button className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-orange-600 transition">
              🛒 Products
            </button>

            {/* Cart Count Badge */}
            <span className="absolute -top-2 -right-2 bg-black text-white text-xs px-2 py-0.5 rounded-full">
              {count}
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}
