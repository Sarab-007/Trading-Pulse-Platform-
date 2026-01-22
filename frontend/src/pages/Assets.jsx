import { useEffect, useState } from 'react'
import { getStocks, getCrypto } from '../services/api'
import Table from '../components/Table'
import Loading from '../components/Loading'

export default function Assets() {
  const [assets, setAssets] = useState([])
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getStocks(), getCrypto()])
      .then(([s, c]) => {
        setAssets([
          ...s.data.map(x => ({ ...x, type: 'stock' })),
          ...c.data.map(x => ({ ...x, type: 'crypto' }))
        ])
      })
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Loading />

  const filtered = assets
    .filter(a => (filter === 'all' ? true : a.type === filter))
    .filter(a =>
      `${a.symbol} ${a.name}`.toLowerCase().includes(search.toLowerCase())
    )

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex flex-wrap gap-3 items-center">
        <select
          value={filter}
          onChange={e => setFilter(e.target.value)}
          className="
            border px-3 py-2 rounded text-sm
            bg-white text-gray-900
            dark:bg-gray-800 dark:text-gray-100
            dark:border-gray-700
            focus:outline-none focus:ring-2 focus:ring-pulse-primary
          "
        >
          <option value="all">All</option>
          <option value="stock">Stocks</option>
          <option value="crypto">Crypto</option>
        </select>

        <input
          type="text"
          placeholder="Search by symbol or name"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="
            border px-3 py-2 rounded text-sm w-64
            bg-white text-gray-900 placeholder-gray-400
            dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-500
            dark:border-gray-700
            focus:outline-none focus:ring-2 focus:ring-pulse-primary
          "
        />
      </div>

      <div className="border rounded bg-white dark:bg-gray-800 dark:border-gray-700">
        <Table data={filtered} />
      </div>
    </div>
  )
}
