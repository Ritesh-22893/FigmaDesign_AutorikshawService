import { useState } from "react";

function Header() {

  

  // local state only for simple UI interaction (search input)
  const [query, setQuery] = useState("");

  return (
    <header className="w-full">
      {/* Top primary nav */}
      <div className="bg-[#131921] text-white">
        <div className="max-w-[1280px] mx-auto px-4">
          <div className="flex items-center gap-4 py-3">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#ff9900] rounded-sm flex items-center justify-center font-extrabold text-black select-none">
                a
              </div>
              <div className="hidden  sm:block font-bold text-lg tracking-tight">
                eShop
              </div>
            </div>

            {/* Search bar */}
            <div className="flex-1">
              <div className="flex">
                <select
                  aria-label="search category"
                  className="hidden md:block rounded-md text-sm text-white bg-gray-700 px-3 font-bold "
                >
                  <option>All</option>
                  <option>Electronics</option>
                  <option>Books</option>
                </select>

                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Search"
                  placeholder="Search for products, brands and more"
                  className="flex-1 px-3 py-2 text-sm rounded-md md:rounded-r-md outline-none  focus:border-b border-slate-50 mx-2 "
                />

                <button
                  type="button"
                  className="ml-2 bg-[#ff9900] text-black font-semibold px-4 rounded-md"
                >
                  Search
                </button>
              </div>
            </div>

            {/* Account / Orders / Cart */}
            <div className="hidden sm:flex items-center gap-6">
              <div className="text-xs text-gray-100">
                <div className="text-gray-200">Hello, Sign in</div>
                <div className="font-semibold">Account</div>
              </div>

              <div className="text-xs text-gray-100">
                <div className="text-gray-200">Returns</div>
                <div className="font-semibold">Orders</div>
              </div>

              <div className="relative">
                <button
                  aria-label="cart"
                  className="w-10 h-10 bg-gray-800 rounded flex items-center justify-center"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-white"
                  >
                    <path
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="10" cy="20" r="1" fill="currentColor" />
                    <circle cx="18" cy="20" r="1" fill="currentColor" />
                  </svg>
                </button>
                <span className="absolute -top-1 -right-1 bg-yellow-400 text-black text-xs font-bold rounded-full px-1">
                  3
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary navigation row */}
        <nav className="bg-[#232F3E]">
          <div className="max-w-[1280px] mx-auto px-4">
            <div className="flex items-center gap-4 text-sm text-gray-100 py-2">
              <button className="flex items-center gap-2">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3 6h18M3 12h18M3 18h18"
                    stroke="#fff"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                All
              </button>

              <a className="hover:underline cursor-pointer">Today's Deals</a>
              <a className="hidden md:inline hover:underline cursor-pointer">
                Customer Service
              </a>
              <a className="hidden md:inline hover:underline cursor-pointer">
                Gift Cards
              </a>
              <a className="hidden lg:inline hover:underline cursor-pointer">
                Sell
              </a>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;
