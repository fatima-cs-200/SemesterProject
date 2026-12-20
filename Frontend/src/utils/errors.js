// Turns an API error into a list of messages the user can read
export const getErrorMessages = (error) => {
  const data = error.response?.data

  if (Array.isArray(data?.errors) && data.errors.length > 0) {
    return data.errors.map((e) => e.message)
  }
  if (data?.message) return [data.message]
  if (error.code === 'ERR_NETWORK' || !error.response) {
    return ['Cannot reach the server. Is the backend running?']
  }
  return ['Something went wrong. Please try again.']
}
