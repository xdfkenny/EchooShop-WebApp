export default defineEventHandler(async (event) => {
  try {
    // For now, return a mock session to avoid auth errors
    // This can be replaced with actual session handling later
    return {
      user: null,
      authenticated: false
    }
  } catch (error) {
    console.error('Session error:', error)
    return {
      user: null,
      authenticated: false
    }
  }
})
