'use client'

import { useState } from 'react'
import { FaSearch, FaAmazon, FaEbay, FaBell, FaChartLine } from 'react-icons/fa'
import { SiWalmart, SiAliexpress } from 'react-icons/si'
import { motion } from 'framer-motion'
import PriceChart from './PriceChart'

interface Product {
  id: string
  name: string
  image: string
  prices: {
    store: string
    price: number
    link: string
    shipping: string
    icon: any
  }[]
  priceHistory: {
    date: string
    price: number
  }[]
}

export default function ProductSearch() {
  const [searchQuery, setSearchQuery] = useState('')
  const [searching, setSearching] = useState(false)
  const [results, setResults] = useState<Product[]>([])
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [showChart, setShowChart] = useState(false)

  // Mock data for demo
  const mockProducts: Product[] = [
    {
      id: '1',
      name: 'Sony WH-1000XM5 Wireless Noise Canceling Headphones',
      image: '/headphones.jpg',
      prices: [
        { store: 'Amazon', price: 349.99, link: '#', shipping: 'Free', icon: FaAmazon },
        { store: 'eBay', price: 369.99, link: '#', shipping: 'Free', icon: FaEbay },
        { store: 'Walmart', price: 379.99, link: '#', shipping: '$5.99', icon: SiWalmart },
        { store: 'AliExpress', price: 329.99, link: '#', shipping: '$12.99', icon: SiAliexpress },
      ],
      priceHistory: [
        { date: '2024-01-01', price: 399.99 },
        { date: '2024-01-15', price: 389.99 },
        { date: '2024-02-01', price: 379.99 },
        { date: '2024-02-15', price: 369.99 },
        { date: '2024-03-01', price: 359.99 },
        { date: '2024-03-15', price: 349.99 },
      ],
    },
    {
      id: '2',
      name: 'Apple AirPods Pro (2nd Generation)',
      image: '/airpods.jpg',
      prices: [
        { store: 'Amazon', price: 249.99, link: '#', shipping: 'Free', icon: FaAmazon },
        { store: 'eBay', price: 259.99, link: '#', shipping: 'Free', icon: FaEbay },
        { store: 'Walmart', price: 249.99, link: '#', shipping: 'Free', icon: SiWalmart },
        { store: 'AliExpress', price: 239.99, link: '#', shipping: '$8.99', icon: SiAliexpress },
      ],
      priceHistory: [
        { date: '2024-01-01', price: 279.99 },
        { date: '2024-01-15', price: 269.99 },
        { date: '2024-02-01', price: 259.99 },
        { date: '2024-02-15', price: 259.99 },
        { date: '2024-03-01', price: 249.99 },
        { date: '2024-03-15', price: 249.99 },
      ],
    },
  ]

  const handleSearch = () => {
    if (!searchQuery.trim()) return

    setSearching(true)
    // Simulate API call
    setTimeout(() => {
      setResults(mockProducts)
      setSearching(false)
    }, 1500)
  }

  const lowestPrice = (product: Product) => {
    return Math.min(...product.prices.map(p => p.price + (p.shipping === 'Free' ? 0 : parseFloat(p.shipping.replace('$', '')))))
  }

  const setAlert = (product: Product) => {
    alert(`Price alert set for ${product.name}. You'll be notified when the price drops!`)
  }

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-8">
      {/* Search Bar */}
      <div className="flex gap-4 mb-8">
        <div className="flex-1 relative">
          <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search for products (e.g., laptop, headphones, camera)..."
            className="w-full pl-12 pr-4 py-4 rounded-lg bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
        </div>
        <button
          onClick={handleSearch}
          disabled={searching}
          className="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {searching ? 'Searching...' : 'Search'}
        </button>
      </div>

      {/* Results */}
      {searching && (
        <div className="text-center text-white py-12">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-white border-t-transparent mx-auto mb-4"></div>
          <p>Comparing prices across stores...</p>
        </div>
      )}

      {!searching && results.length > 0 && (
        <div className="space-y-6">
          {results.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl p-6"
            >
              <div className="flex gap-6">
                {/* Product Image */}
                <div className="w-32 h-32 bg-gray-200 rounded-lg flex items-center justify-center">
                  <span className="text-gray-400">Image</span>
                </div>

                {/* Product Info */}
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">{product.name}</h3>

                  {/* Prices */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                    {product.prices.map((price, index) => (
                      <div
                        key={index}
                        className={`border rounded-lg p-4 ${
                          price.price === Math.min(...product.prices.map(p => p.price))
                            ? 'border-green-500 bg-green-50'
                            : 'border-gray-200'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <price.icon className="text-xl" />
                          <span className="font-semibold text-gray-800">{price.store}</span>
                        </div>
                        <div className="text-2xl font-bold text-gray-800 mb-1">
                          ${price.price}
                        </div>
                        <div className="text-sm text-gray-600 mb-2">
                          Shipping: {price.shipping}
                        </div>
                        <a
                          href={price.link}
                          className="block w-full text-center py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-semibold"
                        >
                          View Deal
                        </a>
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-4">
                    <button
                      onClick={() => setAlert(product)}
                      className="flex items-center gap-2 px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors"
                    >
                      <FaBell />
                      Set Price Alert
                    </button>
                    <button
                      onClick={() => {
                        setSelectedProduct(product)
                        setShowChart(true)
                      }}
                      className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                    >
                      <FaChartLine />
                      View Price History
                    </button>
                  </div>
                </div>
              </div>

              {/* Price Chart */}
              {showChart && selectedProduct?.id === product.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-6 pt-6 border-t"
                >
                  <PriceChart data={product.priceHistory} />
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      )}

      {!searching && results.length === 0 && searchQuery && (
        <div className="text-center text-white py-12">
          <p className="text-xl">No results found. Try a different search term.</p>
        </div>
      )}

      {/* Production Notes */}
      <div className="mt-8 p-4 bg-blue-900/50 rounded-lg text-white text-sm">
        <strong>Production Implementation Notes:</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li>Integrate with real price comparison APIs (PriceAPI, Rainforest API, or custom scraping)</li>
          <li>Add user authentication for price alerts</li>
          <li>Implement email/SMS notifications for price drops</li>
          <li>Add affiliate links for monetization (Amazon Associates, eBay Partner Network)</li>
          <li>Store price history in database for accurate tracking</li>
          <li>Add filters (category, price range, rating, availability)</li>
          <li>Implement product reviews aggregation</li>
        </ul>
      </div>
    </div>
  )
}
