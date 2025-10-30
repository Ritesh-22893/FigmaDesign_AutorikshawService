import React from "react";

/**
 * Hero.jsx
 *
 * Landing page hero section (Amazon-like) built with Tailwind CSS only.
 * - Does NOT use props or advanced React patterns (per requirements).
 * - Contains small internal components (no props) that are reused by name.
 * - Uses static content and public image URLs for placeholders.
 *
 * Place this file at: ecommercewebiste/src/components/Hero.jsx
 */

function PromoBanner() {
  return (
    <div className="bg-yellow-400 text-black text-sm py-2">
      <div className="max-w-[1280px] mx-auto px-4 flex items-center justify-between">
        <div className="font-medium">
          Big Savings — Up to 50% OFF on select categories
        </div>
        <div className="hidden sm:block text-xs">
          Free delivery on orders over $25
        </div>
      </div>
    </div>
  );
}

function MainCarousel() {
  // Static hero with large image and two feature tiles
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-3">
        <div className="lg:col-span-2 p-6 flex flex-col justify-center gap-4">
          <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight text-gray-900">
            Discover everything you need — all in one place
          </h1>
          <p className="text-gray-600 max-w-xl">
            Millions of products, fast delivery, and award-winning customer
            service. Explore deals from top brands and local sellers.
          </p>

          <div className="flex gap-3 mt-4">
            <button className="bg-[#ff9900] text-black font-semibold px-5 py-2 rounded-md shadow-sm hover:brightness-95">
              Shop Top Deals
            </button>
            <button className="border border-gray-200 px-5 py-2 rounded-md text-gray-700 hover:bg-gray-50">
              Browse Categories
            </button>
          </div>
        </div>

        <div className="hidden lg:block">
          <img
            alt="hero"
            src="https://images.unsplash.com/photo-1512295767273-ac7d6c13d0d2?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=3d9f9f7aedcc5fabc4a5f1aaf8a4b8a3"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}

function DealCardA() {
  return (
    <div className="bg-white rounded-lg p-4 shadow-sm flex items-start gap-3">
      <img
        src="https://images.unsplash.com/photo-1585386959984-a415522c48f9?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&s=760d2e7b1fb8a5da4f7c7c2f3d1a7a2f"
        alt="deal"
        className="w-20 h-20 object-cover rounded"
      />
      <div>
        <div className="text-xs text-gray-500">Limited time</div>
        <div className="font-semibold">Noise Cancelling Headphones</div>
        <div className="text-yellow-500 font-bold mt-1">$79.99</div>
      </div>
    </div>
  );
}

function DealCardB() {
  return (
    <div className="bg-white rounded-lg p-4 shadow-sm flex items-start gap-3">
      <img
        src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&s=4bc0b1a3a3a2c6b9aef9d0d1cd7f3b58"
        alt="deal-b"
        className="w-20 h-20 object-cover rounded"
      />
      <div>
        <div className="text-xs text-gray-500">Deal of the day</div>
        <div className="font-semibold">Smart Home Speaker</div>
        <div className="text-yellow-500 font-bold mt-1">$49.00</div>
      </div>
    </div>
  );
}

function ProductCardOne() {
  return (
    <article className="bg-white rounded-lg overflow-hidden shadow-sm">
      <div className="w-full h-44 bg-gray-100 flex items-center justify-center">
        <img
          src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=8a1ebb8e9b0b8a6a1e6f8d4b1c9a3b2f"
          alt="product-1"
          className="object-contain h-40"
        />
      </div>
      <div className="p-4 flex flex-col gap-2">
        <div className="text-sm text-gray-500">Brand • Electronics</div>
        <h3 className="font-semibold text-gray-900">
          Portable Bluetooth Speaker
        </h3>
        <div className="flex items-center justify-between mt-2">
          <div className="text-yellow-500 font-bold">$34.99</div>
          <button className="text-xs bg-[#ff9900] text-black px-3 py-1 rounded">
            Add
          </button>
        </div>
      </div>
    </article>
  );
}

function ProductCardTwo() {
  return (
    <article className="bg-white rounded-lg overflow-hidden shadow-sm">
      <div className="w-full h-44 bg-gray-100 flex items-center justify-center">
        <img
          src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=5df4b9a50e3f8d3f9b1d2c9ee1a4b0f3"
          alt="product-2"
          className="object-contain h-40"
        />
      </div>
      <div className="p-4 flex flex-col gap-2">
        <div className="text-sm text-gray-500">Brand • Home</div>
        <h3 className="font-semibold text-gray-900">Stainless Steel Kettle</h3>
        <div className="flex items-center justify-between mt-2">
          <div className="text-yellow-500 font-bold">$24.50</div>
          <button className="text-xs bg-[#ff9900] text-black px-3 py-1 rounded">
            Add
          </button>
        </div>
      </div>
    </article>
  );
}

function ProductCardThree() {
  return (
    <article className="bg-white rounded-lg overflow-hidden shadow-sm">
      <div className="w-full h-44 bg-gray-100 flex items-center justify-center">
        <img
          src="https://images.unsplash.com/photo-1519222970733-f546218fa6d7?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=18a4f7a5c5b7d0f1b3e2c7d8f4a1c6e9"
          alt="product-3"
          className="object-contain h-40"
        />
      </div>
      <div className="p-4 flex flex-col gap-2">
        <div className="text-sm text-gray-500">Brand • Outdoors</div>
        <h3 className="font-semibold text-gray-900">Insulated Water Bottle</h3>
        <div className="flex items-center justify-between mt-2">
          <div className="text-yellow-500 font-bold">$15.00</div>
          <button className="text-xs bg-[#ff9900] text-black px-3 py-1 rounded">
            Add
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Hero() {
  return (
    <section className="w-full">
      <PromoBanner />

      <div className="max-w-[1280px] mx-auto px-4 mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Main carousel / hero */}
          <div className="lg:col-span-2 space-y-6">
            <MainCarousel />

            {/* Featured products grid */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Featured for you</h2>
                <a className="text-sm text-gray-600 hover:underline">See all</a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                <ProductCardOne />
                <ProductCardTwo />
                <ProductCardThree />
              </div>
            </div>
          </div>

          {/* Right: Deals / recommendations */}
          <aside className="space-y-4">
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-3">
                Deals & Recommendations
              </h3>
              <DealCardA />
              <div className="my-3" />
              <DealCardB />
            </div>

            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-3">
                Browse Departments
              </h3>
              <ul className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                <li className="py-1 hover:text-gray-900 cursor-pointer">
                  Electronics
                </li>
                <li className="py-1 hover:text-gray-900 cursor-pointer">
                  Home
                </li>
                <li className="py-1 hover:text-gray-900 cursor-pointer">
                  Toys
                </li>
                <li className="py-1 hover:text-gray-900 cursor-pointer">
                  Books
                </li>
                <li className="py-1 hover:text-gray-900 cursor-pointer">
                  Fashion
                </li>
                <li className="py-1 hover:text-gray-900 cursor-pointer">
                  Beauty
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-4 shadow-sm text-sm text-gray-600">
              <div className="font-semibold text-gray-900 mb-2">
                Get the app
              </div>
              <p>
                Scan the QR code or download the app to get exclusive offers.
              </p>
              <div className="mt-3 w-full flex items-center justify-center">
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=download_app"
                  alt="qr"
                  className="w-28 h-28"
                />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
