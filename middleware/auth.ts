export default defineNuxtRouteMiddleware((to, from) => {
  const { isAuthenticated } = useUser()
  
  // Redirect to login if not authenticated and trying to access protected routes
  if (!isAuthenticated.value && to.path !== '/login' && to.path !== '/register') {
    return navigateTo('/login')
  }
})
