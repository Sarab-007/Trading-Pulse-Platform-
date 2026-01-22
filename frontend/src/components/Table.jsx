export default function Table({ data, onSort }) {
  if (!data.length) {
    return (
      <div className="text-gray-500 dark:text-gray-400 mt-4">
        No assets found
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border border-gray-200 dark:border-gray-700 text-sm rounded">
        <thead className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200">
          <tr>
            <th
              className="p-3 text-left cursor-pointer"
              onClick={() => onSort?.('symbol')}
            >
              Symbol
            </th>
            <th className="p-3 text-left">Name</th>
            <th
              className="p-3 text-right cursor-pointer"
              onClick={() => onSort?.('currentPrice')}
            >
              Price
            </th>
            <th
              className="p-3 text-right cursor-pointer"
              onClick={() => onSort?.('changePercent')}
            >
              Change %
            </th>
            <th
              className="p-3 text-right cursor-pointer"
              onClick={() => onSort?.('volume')}
            >
              Volume
            </th>
          </tr>
        </thead>

        <tbody>
          {data.map(asset => (
            <tr
              key={asset.symbol}
              className="
                border-t border-gray-200 dark:border-gray-700
                hover:bg-gray-50 dark:hover:bg-gray-700
                transition-colors
              "
            >
              <td className="p-3 font-medium text-gray-900 dark:text-gray-100">
                {asset.symbol}
              </td>

              <td className="p-3 text-gray-700 dark:text-gray-300">
                {asset.name}
              </td>

              <td className="p-3 text-right text-gray-900 dark:text-gray-100">
                ${asset.currentPrice?.toLocaleString()}
              </td>

              <td
                className={`p-3 text-right font-medium ${
                  asset.changePercent >= 0
                    ? 'text-green-600'
                    : 'text-red-600'
                }`}
              >
                {asset.changePercent?.toFixed(2)}%
              </td>

              <td className="p-3 text-right text-gray-700 dark:text-gray-300">
                {asset.volume?.toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
