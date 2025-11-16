export default defineEventHandler(async (event) => {
  try {
    // Get the session from Nuxt Auth
    const session = await getSession(event)
    
    if (!session?.user) {
      return {
        user: null,
        authenticated: false
      }
    }

    return {
      user: session.user,
      authenticated: true
    }
  } catch (error) {
    console.error('Session error:', error)
    return {
      user: null,
      authenticated: false
    }
  }
})
