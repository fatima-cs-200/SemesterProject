import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth.js'
import FormError from '../components/FormError.jsx'
import { inputClass, labelClass, primaryButton } from '../components/formStyles.js'
import { getErrorMessages } from '../utils/errors.js'

export default function Login() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from || '/'

  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState([])
  const [submitting, setSubmitting] = useState(false)

  if (user) return <Navigate to={from} replace />

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrors([])
    setSubmitting(true)
    try {
      await login(form.email, form.password)
      navigate(from, { replace: true })
    } catch (error) {
      setErrors(getErrorMessages(error))
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-md py-10">
      <h1 className="text-4xl font-semibold">Welcome back</h1>
      <p className="mt-2 text-sm text-ink/60">Sign in to see your style profile and saved items.</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <FormError messages={errors} />
        <div>
          <label htmlFor="email" className={labelClass}>Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required
            value={form.email} onChange={handleChange} className={inputClass} />
        </div>
        <div>
          <label htmlFor="password" className={labelClass}>Password</label>
          <input id="password" name="password" type="password" autoComplete="current-password" required
            value={form.password} onChange={handleChange} className={inputClass} />
        </div>
        <button type="submit" disabled={submitting} className={`${primaryButton} w-full`}>
          {submitting ? 'Signing in...' : 'Sign in'}
        </button>
      </form>

      <p className="mt-6 text-sm text-ink/60">
        New to StyleSync?{' '}
        <Link to="/register" className="text-accent hover:text-accent-dark">Create an account</Link>
      </p>
    </div>
  )
}
