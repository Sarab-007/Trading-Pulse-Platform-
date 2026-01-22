import { useEffect, useState } from 'react'
import { getDashboard } from '../services/api'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import StatCard from '../components/StatCard'
import Badge from '../components/Badge'
import PortfolioChart from '../components/PortfolioChart'
import MarketMoversChart from '../components/MarketMoversChart'

export default function Dashboard() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let mounted = true

    getDashboard()
      .then(res => {
        if (!mounted) return
        setData(res?.data?.data ?? null)
      })
      .catch(() => mounted && setError(true))
      .finally(() => mounted && setLoading(false))

    return () => (mounted = false)
  }, [])

  if (loading) return <Loading />
  if (error || !data) return <ErrorState />

  const {
    portfolio,
    topGainers = [],
    topLosers = [],
    recentNews = [],
    activeAlerts = []
  } = data

  return (
    <div className="space-y-10">

      {/* ===== KPI SUMMARY ===== */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="Total Portfolio Value"
          value={`$${portfolio.totalValue.toLocaleString()}`}
        />
        <StatCard
          title="Total Change"
          value={`$${portfolio.totalChange.toLocaleString()}`}
          trend={portfolio.totalChange}
        />
        <StatCard
          title="Change %"
          value={`${portfolio.totalChangePercent}%`}
          trend={portfolio.totalChangePercent}
        />
      </section>

      {/* ===== ANALYTICS ===== */}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* Portfolio Allocation */}
        <div className="border rounded-lg p-5 bg-white dark:bg-gray-900">
          <header className="mb-3">
            <h2 className="text-lg font-semibold">
              Portfolio Allocation
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Asset value distribution
            </p>
          </header>

          <PortfolioChart assets={portfolio.assets} />
        </div>

        {/* Market Movers */}
        <div className="border rounded-lg p-5 bg-white dark:bg-gray-900">
          <header className="mb-3">
            <h2 className="text-lg font-semibold">
              Market Movers
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Top gainers vs losers
            </p>
          </header>

          <MarketMoversChart
            gainers={topGainers}
            losers={topLosers}
          />
        </div>
      </section>

      {/* ===== NEWS ===== */}
      <section className="border rounded-lg p-5 bg-white dark:bg-gray-900">
        <h2 className="font-semibold text-lg mb-4">
          Recent News
        </h2>

        {recentNews.slice(0, 5).map(n => (
          <article
            key={n.id}
            className="pb-3 mb-3 border-b last:border-b-0"
          >
            <div className="flex justify-between items-start gap-4">
              <span className="font-medium leading-snug">
                {n.title}
              </span>
              <Badge label={n.category} />
            </div>

            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {n.source} • {new Date(n.timestamp).toLocaleString()}
            </div>
          </article>
        ))}
      </section>

      {/* ===== ALERTS ===== */}
      <section className="border rounded-lg p-5 bg-white dark:bg-gray-900">
        <h2 className="font-semibold text-lg mb-4">
          Active Alerts
        </h2>

        {activeAlerts.slice(0, 5).map(a => (
          <div
            key={a.id}
            className="flex justify-between items-center gap-4 py-2 border-b last:border-b-0"
          >
            <span className="text-sm leading-snug">
              {a.message}
            </span>
            <Badge label={a.severity} />
          </div>
        ))}
      </section>

    </div>
  )
}
