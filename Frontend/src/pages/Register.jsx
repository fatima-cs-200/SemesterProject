import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth.js'
import FormError from '../components/FormError.jsx'
import { inputClass, labelClass, primaryButton } from '../components/formStyles.js'
import { getErrorMessages } from '../utils/errors.js'

export default function Register() {
  const { user, register } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', gender: '' })
  const [errors, setErrors] = useState([])
  const [submitting, setSubmitting] = useState(false)

  // While submitting we are about to go to /profile, so do not redirect to Home first
  if (user && !submitting) return <Navigate to="/" replace />

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (form.password !== form.confirm) {
      setErrors(['Passwords do not match.'])
      return
    }

    setErrors([])
    setSubmitting(true)
    try {
      const { name, email, password, gender } = form
      await register({ name, email, password, ...(gender && { gender }) })
      // New users go straight to setting up their style profile
      navigate('/profile', { replace: true, state: { welcome: true } })
    } catch (error) {
      setErrors(getErrorMessages(error))
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-md py-10">
      <h1 className="text-4xl font-semibold">Create your account</h1>
      <p className="mt-2 text-sm text-ink/60">Tell us your style and we will build outfits around it.</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <FormError messages={errors} />
        <div>
          <label htmlFor="name" className={labelClass}>Full name</label>
          <input id="name" name="name" autoComplete="name" required minLength={2}
            value={form.name} onChange={handleChange} className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required
            value={form.email} onChange={handleChange} className={inputClass} />
        </div>
        <div>
          <label htmlFor="gender" className={labelClass}>Shop for (optional)</label>
          <select id="gender" name="gender" value={form.gender} onChange={handleChange} className={inputClass}>
            <option value="">Prefer not to say</option>
            <option value="Female">Women</option>
            <option value="Male">Men</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div>
          <label htmlFor="password" className={labelClass}>Password</label>
          <input id="password" name="password" type="password" autoComplete="new-password" required minLength={8}
            value={form.password} onChange={handleChange} className={inputClass} />
          <p className="mt-1 text-xs text-ink/50">At least 8 characters, with a letter and a number.</p>
        </div>
        <div>
          <label htmlFor="confirm" className={labelClass}>Confirm password</label>
          <input id="confirm" name="confirm" type="password" autoComplete="new-password" required
            value={form.confirm} onChange={handleChange} className={inputClass} />
        </div>
        <button type="submit" disabled={submitting} className={`${primaryButton} w-full`}>
          {submitting ? 'Creating account...' : 'Create account'}
        </button>
      </form>

      <p className="mt-6 text-sm text-ink/60">
        Already have an account?{' '}
        <Link to="/login" className="text-accent hover:text-accent-dark">Sign in</Link>
      </p>
    </div>
  )
}
