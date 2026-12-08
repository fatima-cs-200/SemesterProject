import { useEffect, useState } from 'react'

// Runs an API request and returns { data, error, loading }.
// Re-runs whenever the values in `deps` change.
export default function useApi(requestFn, deps = []) {
  const key = JSON.stringify(deps)
  const [result, setResult] = useState({ key: null, data: null, error: null })

  useEffect(() => {
    let cancelled = false
    requestFn()
      .then((res) => {
        if (!cancelled) setResult({ key, data: res.data, error: null })
      })
      .catch((err) => {
        if (!cancelled) {
          const message = err.response?.data?.message || err.message
          setResult({ key, data: null, error: message })
        }
      })
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  const loading = result.key !== key
  return {
    data: loading ? null : result.data,
    error: loading ? null : result.error,
    loading,
  }
}
