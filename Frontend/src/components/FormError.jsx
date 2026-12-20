export default function FormError({ messages }) {
  if (!messages || messages.length === 0) return null

  return (
    <div role="alert" className="rounded-sm border border-red-200 bg-red-50 p-3 text-sm text-red-700">
      {messages.map((message) => (
        <p key={message}>{message}</p>
      ))}
    </div>
  )
}
