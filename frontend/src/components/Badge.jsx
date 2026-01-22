export default function Badge({ value, severity, label }) {
  let color = 'bg-gray-200 text-gray-800'

  if (severity) {
    if (severity === 'high') color = 'bg-red-100 text-red-700'
    if (severity === 'medium') color = 'bg-yellow-100 text-yellow-700'
    if (severity === 'low') color = 'bg-green-100 text-green-700'
  }

  if (typeof value === 'number') {
    color = value >= 0 ? 'text-green-600' : 'text-red-600'
    return <span className={color}>{value.toFixed(2)}%</span>
  }

  return (
    <span className={`px-2 py-0.5 text-xs rounded ${color}`}>
      {label || severity}
    </span>
  )
}
