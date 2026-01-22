import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from 'recharts'

export default function PortfolioChart({ assets = [] }) {
  if (!assets.length) return null

  const data = assets.map(a => ({
    name: a.assetId,
    value: a.value
  }))

  return (
    <div className="h-[320px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="portfolioFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22c55e" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" opacity={0.15} />

          <XAxis dataKey="name" />
          <YAxis tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />

          <Tooltip
            contentStyle={{
              backgroundColor: '#111827',
              borderRadius: 8,
              border: 'none',
              color: '#fff'
            }}
            formatter={v => `$${v.toLocaleString()}`}
          />

          <Area
            type="monotone"
            dataKey="value"
            stroke="#22c55e"
            strokeWidth={2}
            fill="url(#portfolioFill)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
