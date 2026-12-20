import { useCallback, useEffect, useMemo, useState } from 'react'
import { AuthContext } from './authContext.js'
import { TOKEN_KEY } from '../api/axios.js'
import * as authApi from '../api/auth.js'

export default function AuthProvider({ children }) {
  // If a token is saved we start in "loading" until the server confirms who it is
  const [state, setState] = useState(() => ({
    user: null,
    loading: Boolean(localStorage.getItem(TOKEN_KEY)),
  }))

  // Restore the session after a page refresh
  useEffect(() => {
    if (!localStorage.getItem(TOKEN_KEY)) return
    let cancelled = false

    authApi
      .fetchMe()
      .then((res) => {
        if (!cancelled) setState({ user: res.data.user, loading: false })
      })
      .catch(() => {
        localStorage.removeItem(TOKEN_KEY)
        if (!cancelled) setState({ user: null, loading: false })
      })

    return () => {
      cancelled = true
    }
  }, [])

  // The API client fires this event when the token has expired
  useEffect(() => {
    const onExpired = () => setState({ user: null, loading: false })
    window.addEventListener('auth:expired', onExpired)
    return () => window.removeEventListener('auth:expired', onExpired)
  }, [])

  const login = useCallback(async (email, password) => {
    const { data } = await authApi.login({ email, password })
    localStorage.setItem(TOKEN_KEY, data.token)
    setState({ user: data.user, loading: false })
    return data.user
  }, [])

  const register = useCallback(async (form) => {
    const { data } = await authApi.register(form)
    localStorage.setItem(TOKEN_KEY, data.token)
    setState({ user: data.user, loading: false })
    return data.user
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY)
    setState({ user: null, loading: false })
  }, [])

  const setUser = useCallback((user) => setState((s) => ({ ...s, user })), [])

  const value = useMemo(
    () => ({
      user: state.user,
      loading: state.loading,
      isAdmin: state.user?.role === 'Admin',
      login,
      register,
      logout,
      setUser,
    }),
    [state, login, register, logout, setUser],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
