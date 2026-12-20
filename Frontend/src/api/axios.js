import axios from 'axios'

export const TOKEN_KEY = 'token'

// In development the Vite proxy forwards "/api" to the backend.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 15000,
})

// Attach the login token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY)
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// If the token has expired, forget it and tell the app to log the user out
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url || ''
    const isLoginOrRegister = url.startsWith('/auth/login') || url.startsWith('/auth/register')

    if (error.response?.status === 401 && !isLoginOrRegister && localStorage.getItem(TOKEN_KEY)) {
      localStorage.removeItem(TOKEN_KEY)
      window.dispatchEvent(new Event('auth:expired'))
    }
    return Promise.reject(error)
  },
)

export default api
