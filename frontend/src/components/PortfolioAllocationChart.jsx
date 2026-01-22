import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts'

export default function PortfolioAllocationChart({ assets = [] }) {
  if (!assets.length) return null

  const data = assets.map(a => ({
    name: a.assetId,
    value: a.value
  }))

  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="allocGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" opacity={0.2} />

          <XAxis
            dataKey="name"
            stroke="#9ca3af"
          />

          <YAxis
            stroke="#9ca3af"
            tickFormatter={v => `$${(v / 1000).toFixed(0)}k`}
          />

          <Tooltip
            formatter={v => `$${v.toLocaleString()}`}
            contentStyle={{
              backgroundColor: '#111827',
              border: '1px solid #374151',
              borderRadius: 8,
              color: '#f9fafb'
            }}
            labelStyle={{ color: '#e5e7eb', fontWeight: 600 }}
          />

          <Area
            type="monotone"
            dataKey="value"
            stroke="#6366f1"
            strokeWidth={2}
            fill="url(#allocGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
