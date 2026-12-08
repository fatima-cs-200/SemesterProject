import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="py-24 text-center">
      <p className="font-serif text-7xl text-accent">404</p>
      <p className="mt-4 text-ink/70">We could not find that page.</p>
      <Link to="/" className="mt-6 inline-block text-sm text-accent hover:text-accent-dark">
        Back to home
      </Link>
    </div>
  )
}
