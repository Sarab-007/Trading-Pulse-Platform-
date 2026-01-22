export default function PriceChart({ data }) {
  if (!data || !data.length) {
    return (
      <div className="text-sm text-gray-500">
        No historical data available
      </div>
    )
  }

  return (
    <div className="border p-4 rounded">
      <div className="text-sm font-medium mb-2">Portfolio History</div>
      <ul className="text-xs text-gray-600 space-y-1">
        {data.slice(-5).map((d, i) => (
          <li key={i}>
            {new Date(d.date).toLocaleDateString()} — {d.value}
          </li>
        ))}
      </ul>
    </div>
  )
}
