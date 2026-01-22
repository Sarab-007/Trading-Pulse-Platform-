import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from 'recharts'

export default function MarketMoversChart({ gainers = [], losers = [] }) {
  const data = [
    ...gainers.slice(0, 3).map(a => ({
      name: a.symbol,
      change: a.changePercent
    })),
    ...losers.slice(0, 3).map(a => ({
      name: a.symbol,
      change: a.changePercent
    }))
  ]

  return (
    <div className="h-[320px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
          <XAxis dataKey="name" />
          <YAxis tickFormatter={v => `${v}%`} />

          <Tooltip
            contentStyle={{
              backgroundColor: '#111827',
              borderRadius: 8,
              border: 'none',
              color: '#fff'
            }}
            formatter={v => `${v}%`}
          />

          <Bar
            dataKey="change"
            fill="#6366f1"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
