import { useEffect, useState } from 'react'

export default function useApi(apiFn, deps = []) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let mounted = true

    async function fetchData() {
      try {
        setLoading(true)
        const res = await apiFn()
        if (mounted) setData(res.data)
      } catch (err) {
        console.error(err)
        if (mounted) {
          setError(
            err?.response?.data?.message ||
            'Something went wrong. Please try again.'
          )
        }
      } finally {
        mounted && setLoading(false)
      }
    }

    fetchData()
    return () => (mounted = false)
  }, deps)

  return { data, loading, error }
}
