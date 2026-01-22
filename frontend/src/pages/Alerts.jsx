import { useEffect, useState } from 'react'
import { getAlerts } from '../services/api'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import Badge from '../components/Badge'

export default function Alerts() {
  const [alerts, setAlerts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    setLoading(true)
    getAlerts()
      .then(res => {
        // ✅ THIS ENDPOINT RETURNS ARRAY DIRECTLY
        const alertArray = Array.isArray(res?.data?.data)
          ? res.data.data
          : []

        setAlerts(alertArray)
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Loading />
  if (error) return <ErrorState />

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Alerts</h1>

      {alerts.length === 0 && (
        <div className="text-sm text-gray-500">
          No alerts available
        </div>
      )}

      {alerts.map(alert => (
        <div
          key={alert.id}
          className="border rounded p-4 flex justify-between items-start"
        >
          <div>
            <div className="font-medium">
              {alert.title ?? alert.message}
            </div>

            <div className="text-xs text-gray-500 mt-1">
              {new Date(alert.timestamp).toLocaleString()}
            </div>

            {alert.assetId && (
              <div className="text-xs text-gray-400 mt-1">
                Asset: {alert.assetId.toUpperCase()} ({alert.assetType})
              </div>
            )}
          </div>

          <Badge label={alert.severity} />
        </div>
      ))}
    </div>
  )
}
