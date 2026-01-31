import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Price Comparison - Find the Best Deals Online | Compare Prices Across Stores',
  description: 'Compare prices from Amazon, eBay, Walmart, and more. Track price history, set alerts for price drops, and find the best deals. Save money on every purchase with real-time price tracking.',
  keywords: 'price comparison, compare prices, best deals, price tracker, price alert, price history, online shopping, Amazon deals, eBay prices, Walmart deals, shopping comparison',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
