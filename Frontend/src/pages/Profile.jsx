import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import useAuth from '../hooks/useAuth.js'
import * as authApi from '../api/auth.js'
import FormError from '../components/FormError.jsx'
import { inputClass, labelClass, primaryButton } from '../components/formStyles.js'
import { getErrorMessages } from '../utils/errors.js'

const STYLES = ['classic', 'minimal', 'elegant', 'feminine', 'casual', 'street', 'bold', 'preppy', 'relaxed', 'cozy']
const COLORS = ['black', 'white', 'grey', 'navy', 'beige', 'brown', 'red', 'pink', 'green', 'blue']
const OCCASIONS = ['everyday', 'office', 'dinner', 'party', 'wedding', 'travel', 'weekend', 'vacation']

function ChipGroup({ label, options, selected, onToggle }) {
  return (
    <div>
      <p className={labelClass}>{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const active = selected.includes(option)
          return (
            <button
              key={option}
              type="button"
              aria-pressed={active}
              onClick={() => onToggle(option)}
              className={`rounded-sm border px-3 py-1.5 text-sm capitalize transition-colors ${
                active ? 'border-ink bg-ink text-paper' : 'border-stone-line hover:border-ink'
              }`}
            >
              {option}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function Section({ title, children }) {
  return (
    <section className="rounded-sm border border-stone-line bg-white/50 p-6">
      <h2 className="mb-5 text-2xl font-semibold">{title}</h2>
      {children}
    </section>
  )
}

export default function Profile() {
  const { user, setUser } = useAuth()
  const location = useLocation()
  const prefs = user.preferences || {}

  const [account, setAccount] = useState({ name: user.name, gender: user.gender || '' })
  const [styles, setStyles] = useState(prefs.styles || [])
  const [colors, setColors] = useState(prefs.colors || [])
  const [occasions, setOccasions] = useState(prefs.occasions || [])
  const [budget, setBudget] = useState({ min: prefs.budgetMin ?? '', max: prefs.budgetMax ?? '' })
  const [sizes, setSizes] = useState({ top: prefs.sizes?.top || '', bottom: prefs.sizes?.bottom || '', shoes: prefs.sizes?.shoes || '' })
  const [password, setPassword] = useState({ currentPassword: '', newPassword: '' })

  const [saveState, setSaveState] = useState({ errors: [], message: '' })
  const [passwordState, setPasswordState] = useState({ errors: [], message: '' })

  const toggle = (list, setList) => (value) =>
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value])

  const handleSave = async (e) => {
    e.preventDefault()
    setSaveState({ errors: [], message: '' })

    const min = budget.min === '' ? undefined : Number(budget.min)
    const max = budget.max === '' ? undefined : Number(budget.max)
    if (min !== undefined && max !== undefined && min > max) {
      setSaveState({ errors: ['Minimum budget cannot be higher than maximum budget.'], message: '' })
      return
    }

    try {
      const { data } = await authApi.updateProfile({
        name: account.name,
        ...(account.gender && { gender: account.gender }),
        preferences: {
          styles,
          colors,
          occasions,
          ...(min !== undefined && { budgetMin: min }),
          ...(max !== undefined && { budgetMax: max }),
          sizes,
        },
        onboardingCompleted: true,
      })
      setUser(data.user)
      setSaveState({ errors: [], message: 'Your profile has been saved.' })
    } catch (error) {
      setSaveState({ errors: getErrorMessages(error), message: '' })
    }
  }

  const handlePassword = async (e) => {
    e.preventDefault()
    setPasswordState({ errors: [], message: '' })
    try {
      await authApi.changePassword(password)
      setPassword({ currentPassword: '', newPassword: '' })
      setPasswordState({ errors: [], message: 'Password changed.' })
    } catch (error) {
      setPasswordState({ errors: getErrorMessages(error), message: '' })
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <h1 className="text-4xl font-semibold">Your style profile</h1>
        <p className="mt-2 text-ink/60">{user.email}</p>
        {location.state?.welcome && (
          <p className="mt-4 rounded-sm border border-stone-line bg-sand p-4 text-sm">
            Welcome to StyleSync! Pick a few styles, colors and occasions below and your
            recommendations will start matching your taste.
          </p>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        <Section title="About you">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="name" className={labelClass}>Name</label>
              <input id="name" value={account.name} required minLength={2}
                onChange={(e) => setAccount({ ...account, name: e.target.value })} className={inputClass} />
            </div>
            <div>
              <label htmlFor="gender" className={labelClass}>Shop for</label>
              <select id="gender" value={account.gender}
                onChange={(e) => setAccount({ ...account, gender: e.target.value })} className={inputClass}>
                <option value="">Not set</option>
                <option value="Female">Women</option>
                <option value="Male">Men</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
        </Section>

        <Section title="Style preferences">
          <div className="space-y-6">
            <ChipGroup label="Styles you like" options={STYLES} selected={styles} onToggle={toggle(styles, setStyles)} />
            <ChipGroup label="Favorite colors" options={COLORS} selected={colors} onToggle={toggle(colors, setColors)} />
            <ChipGroup label="What do you dress for?" options={OCCASIONS} selected={occasions} onToggle={toggle(occasions, setOccasions)} />

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="budgetMin" className={labelClass}>Budget from</label>
                <input id="budgetMin" type="number" min="0" value={budget.min}
                  onChange={(e) => setBudget({ ...budget, min: e.target.value })} className={inputClass} />
              </div>
              <div>
                <label htmlFor="budgetMax" className={labelClass}>Budget up to</label>
                <input id="budgetMax" type="number" min="0" value={budget.max}
                  onChange={(e) => setBudget({ ...budget, max: e.target.value })} className={inputClass} />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {[['top', 'Top size'], ['bottom', 'Bottom size'], ['shoes', 'Shoe size']].map(([key, label]) => (
                <div key={key}>
                  <label htmlFor={`size-${key}`} className={labelClass}>{label}</label>
                  <input id={`size-${key}`} maxLength={10} value={sizes[key]}
                    onChange={(e) => setSizes({ ...sizes, [key]: e.target.value })} className={inputClass} />
                </div>
              ))}
            </div>
          </div>
        </Section>

        <FormError messages={saveState.errors} />
        {saveState.message && <p role="status" className="text-sm text-green-700">{saveState.message}</p>}
        <button type="submit" className={primaryButton}>Save profile</button>
      </form>

      <Section title="Change password">
        <form onSubmit={handlePassword} className="space-y-4">
          <FormError messages={passwordState.errors} />
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="currentPassword" className={labelClass}>Current password</label>
              <input id="currentPassword" type="password" autoComplete="current-password" required
                value={password.currentPassword}
                onChange={(e) => setPassword({ ...password, currentPassword: e.target.value })} className={inputClass} />
            </div>
            <div>
              <label htmlFor="newPassword" className={labelClass}>New password</label>
              <input id="newPassword" type="password" autoComplete="new-password" required minLength={8}
                value={password.newPassword}
                onChange={(e) => setPassword({ ...password, newPassword: e.target.value })} className={inputClass} />
            </div>
          </div>
          {passwordState.message && <p role="status" className="text-sm text-green-700">{passwordState.message}</p>}
          <button type="submit" className={primaryButton}>Update password</button>
        </form>
      </Section>
    </div>
  )
}
