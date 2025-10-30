import React, { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    // No external effects per requirements — keep simple and local.
    // In a real app you'd POST to an API or use context/props.
    // Here we just clear the input to indicate a (fake) submit.
    setEmail("");
  }

  return (
    <footer className="w-full bg-gray-50 text-gray-700 mt-12 border-t border-gray-200">
      <div className="max-w-[1280px] mx-auto px-4 py-12">
        {/* Top area: newsletter + trust badges */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-2xl font-extrabold text-gray-900">
              Save with eShop
            </h4>
            <p className="text-sm text-gray-600 max-w-xl">
              Get the latest deals, product news, and exclusive offers —
              delivered to your inbox.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-3 flex flex-col sm:flex-row gap-3 sm:items-center"
            >
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <button
                type="submit"
                className="bg-[#ff9900] text-black font-semibold px-4 py-2 rounded-md shadow-sm hover:brightness-95"
              >
                Subscribe
              </button>
            </form>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded shadow flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-gray-700"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden
                >
                  <path
                    d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V7"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M7 3h10l4 4H3l4-4z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div>
                <div className="text-sm font-semibold text-gray-900">
                  Fast, reliable delivery
                </div>
                <div className="text-xs text-gray-500">
                  Tracked shipping and easy returns
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded shadow flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-gray-700"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden
                >
                  <path
                    d="M12 12v.01M8 12h.01M16 12h.01M21 12c0 4.418-3.582 8-8 8s-8-3.582-8-8 3.582-8 8-8 8 3.582 8 8z"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div>
                <div className="text-sm font-semibold text-gray-900">
                  24/7 customer service
                </div>
                <div className="text-xs text-gray-500">We're here to help</div>
              </div>
            </div>
          </div>
        </div>

        {/* Link columns */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-6 border-t border-gray-200 pt-8">
          <div>
            <h5 className="text-sm font-semibold text-gray-900 mb-3">Shop</h5>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="hover:text-gray-900 cursor-pointer">
                Electronics
              </li>
              <li className="hover:text-gray-900 cursor-pointer">
                Home & Kitchen
              </li>
              <li className="hover:text-gray-900 cursor-pointer">Fashion</li>
              <li className="hover:text-gray-900 cursor-pointer">
                Toys & Games
              </li>
            </ul>
          </div>

          <div>
            <h5 className="text-sm font-semibold text-gray-900 mb-3">Help</h5>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="hover:text-gray-900 cursor-pointer">
                Customer Service
              </li>
              <li className="hover:text-gray-900 cursor-pointer">Returns</li>
              <li className="hover:text-gray-900 cursor-pointer">
                Shipping Info
              </li>
              <li className="hover:text-gray-900 cursor-pointer">FAQs</li>
            </ul>
          </div>

          <div>
            <h5 className="text-sm font-semibold text-gray-900 mb-3">
              Company
            </h5>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="hover:text-gray-900 cursor-pointer">About Us</li>
              <li className="hover:text-gray-900 cursor-pointer">Careers</li>
              <li className="hover:text-gray-900 cursor-pointer">Press</li>
            </ul>
          </div>

          <div>
            <h5 className="text-sm font-semibold text-gray-900 mb-3">Legal</h5>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="hover:text-gray-900 cursor-pointer">
                Privacy Policy
              </li>
              <li className="hover:text-gray-900 cursor-pointer">
                Terms of Use
              </li>
              <li className="hover:text-gray-900 cursor-pointer">
                Accessibility
              </li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1 lg:col-span-1">
            <h5 className="text-sm font-semibold text-gray-900 mb-3">
              Connect
            </h5>
            <div className="flex items-center gap-3">
              <a
                className="w-9 h-9 bg-white rounded shadow flex items-center justify-center hover:bg-gray-100"
                aria-label="facebook"
              >
                <svg
                  className="w-4 h-4 text-gray-700"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M22 12a10 10 0 10-11.5 9.9v-7h-2.2v-2.9h2.2V9.4c0-2.2 1.3-3.4 3.3-3.4.96 0 1.97.17 1.97.17v2.2h-1.12c-1.1 0-1.44.68-1.44 1.37v1.66h2.45l-.39 2.9h-2.06v7A10 10 0 0022 12z" />
                </svg>
              </a>
              <a
                className="w-9 h-9 bg-white rounded shadow flex items-center justify-center hover:bg-gray-100"
                aria-label="twitter"
              >
                <svg
                  className="w-4 h-4 text-gray-700"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M22 5.92c-.6.27-1.24.45-1.92.53.69-.42 1.22-1.1 1.47-1.9-.65.38-1.37.65-2.14.8A3.2 3.2 0 0015.5 4c-1.76 0-3.18 1.44-3.18 3.22 0 .25.03.5.08.74-2.64-.13-4.98-1.42-6.55-3.38-.28.5-.44 1.08-.44 1.7 0 1.18.56 2.22 1.42 2.83-.52-.02-1.02-.16-1.45-.4v.04c0 1.66 1.17 3.04 2.72 3.36-.28.07-.58.11-.89.11-.22 0-.44-.02-.65-.06.44 1.36 1.71 2.35 3.22 2.38A6.44 6.44 0 012 19.54 9.06 9.06 0 008.3 21c5.98 0 9.26-4.92 9.26-9.19v-.42c.64-.46 1.2-1.04 1.63-1.7-.59.26-1.22.44-1.88.52.68-.45 1.2-1.14 1.45-1.98z" />
                </svg>
              </a>
              <a
                className="w-9 h-9 bg-white rounded shadow flex items-center justify-center hover:bg-gray-100"
                aria-label="instagram"
              >
                <svg
                  className="w-4 h-4 text-gray-700"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 5.9a4.1 4.1 0 100 8.2 4.1 4.1 0 000-8.2zM18.5 6a.9.9 0 11-1.8 0 .9.9 0 011.8 0z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-4">
            <div className="text-xs text-gray-500">
              © {new Date().getFullYear()} eShop
            </div>
            <div className="hidden sm:block">Privacy · Terms · Sitemap</div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-xs text-gray-500">Payment methods:</div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-5 bg-gray-200 rounded-sm flex items-center justify-center text-xs">
                V
              </div>
              <div className="w-8 h-5 bg-gray-200 rounded-sm flex items-center justify-center text-xs">
                M
              </div>
              <div className="w-8 h-5 bg-gray-200 rounded-sm flex items-center justify-center text-xs">
                P
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
