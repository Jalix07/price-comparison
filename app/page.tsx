'use client'

import { FaSearch, FaBell, FaChartLine, FaTag } from 'react-icons/fa'
import ProductSearch from '@/components/ProductSearch'

export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">
            Price Comparison Tool
          </h1>
          <p className="text-xl text-white/90">
            Compare prices from Amazon, eBay, Walmart & more. Find the best deals and save money!
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white/10 backdrop-blur-lg rounded-lg p-6 text-white">
            <FaSearch className="text-4xl mb-4" />
            <h3 className="text-lg font-semibold mb-2">Search Products</h3>
            <p className="text-sm text-white/80">
              Find any product across multiple stores
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-lg p-6 text-white">
            <FaChartLine className="text-4xl mb-4" />
            <h3 className="text-lg font-semibold mb-2">Price History</h3>
            <p className="text-sm text-white/80">
              Track price trends over time
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-lg p-6 text-white">
            <FaBell className="text-4xl mb-4" />
            <h3 className="text-lg font-semibold mb-2">Price Alerts</h3>
            <p className="text-sm text-white/80">
              Get notified when prices drop
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-lg p-6 text-white">
            <FaTag className="text-4xl mb-4" />
            <h3 className="text-lg font-semibold mb-2">Best Deals</h3>
            <p className="text-sm text-white/80">
              Discover daily hot deals
            </p>
          </div>
        </div>

        {/* Product Search Component */}
        <ProductSearch />

        {/* Stats */}
        <div className="mt-12 text-center text-white">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-4xl font-bold">15M+</div>
              <div className="text-white/80">Products Tracked</div>
            </div>
            <div>
              <div className="text-4xl font-bold">50K+</div>
              <div className="text-white/80">Stores Compared</div>
            </div>
            <div>
              <div className="text-4xl font-bold">$2.5B+</div>
              <div className="text-white/80">Saved by Users</div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
