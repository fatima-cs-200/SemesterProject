// Small helper for loading / error / empty states
export function Loading({ label = 'Loading...' }) {
  return <p className="py-16 text-center text-sm text-ink/50">{label}</p>
}

export function ErrorMessage({ message }) {
  return (
    <div className="mx-auto my-10 max-w-md rounded border border-red-200 bg-red-50 p-4 text-center text-sm text-red-700">
      <p className="font-medium">Something went wrong</p>
      <p className="mt-1">{message}</p>
      <p className="mt-2 text-xs text-red-500">
        Is the backend running on port 5000?
      </p>
    </div>
  )
}

export function Empty({ children }) {
  return <p className="py-16 text-center text-sm text-ink/50">{children}</p>
}
