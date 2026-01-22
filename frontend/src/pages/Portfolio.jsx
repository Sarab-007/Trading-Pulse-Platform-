import { useEffect, useState } from 'react'
import { getPortfolio } from '../services/api'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import PortfolioChart from '../components/PortfolioChart'

export default function Portfolio() {
  const [portfolio, setPortfolio] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    setLoading(true)
    getPortfolio()
      .then(res => {
        const data = res?.data?.data
        setPortfolio(data ?? null)
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Loading />
  if (error || !portfolio) return <ErrorState />

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">Portfolio</h1>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="border rounded p-4">
          <div className="text-sm text-gray-500">Total Value</div>
          <div className="text-xl font-semibold">
            ${portfolio.totalValue.toLocaleString()}
          </div>
        </div>

        <div className="border rounded p-4">
          <div className="text-sm text-gray-500">Total Change</div>
          <div
            className={`text-xl font-semibold ${
              portfolio.totalChange >= 0
                ? 'text-green-600'
                : 'text-red-600'
            }`}
          >
            ${portfolio.totalChange.toLocaleString()}
          </div>
        </div>

        <div className="border rounded p-4">
          <div className="text-sm text-gray-500">Change %</div>
          <div
            className={`text-xl font-semibold ${
              portfolio.totalChangePercent >= 0
                ? 'text-green-600'
                : 'text-red-600'
            }`}
          >
            {portfolio.totalChangePercent}%
          </div>
        </div>
      </div>

      {/* ✅ Portfolio Chart */}
 {/* Portfolio Chart */}
<div className="border rounded p-4 bg-white dark:bg-gray-800">
  <h2 className="font-semibold mb-3">Portfolio Distribution</h2>
  <PortfolioChart assets={portfolio.assets} />
</div>


      {/* Holdings */}
      <div className="border rounded p-4">
        <h2 className="font-medium mb-3">Holdings</h2>

        {portfolio.assets.map(asset => (
          <div
            key={asset.assetId}
            className="flex justify-between text-sm py-1"
          >
            <span>{asset.assetId}</span>
            <span>${asset.value.toLocaleString()}</span>
          </div>
        ))}
      </div>

      {/* Watchlist */}
      <div className="border rounded p-4">
        <h2 className="font-medium mb-3">Watchlist</h2>

        <div className="flex gap-2 flex-wrap">
          {portfolio.watchlist.map(symbol => (
            <span
              key={symbol}
              className="px-2 py-1 border rounded text-sm"
            >
              {symbol}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
