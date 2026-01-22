export default function StatCard({ title, value, trend }) {
  const isPositive =
    typeof trend === 'number' ? trend >= 0 : null

  return (
    <div className="border rounded p-4">
      <div className="text-sm text-gray-500 mb-1">
        {title}
      </div>

      <div
        className={`text-xl font-semibold ${
          isPositive === null
            ? ''
            : isPositive
            ? 'text-green-600'
            : 'text-red-600'
        }`}
      >
        {value}
      </div>
    </div>
  )
}
