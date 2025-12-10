export default defineNuxtRouteMiddleware((to, from) => {
  const { isAuthenticated, user } = useUser()
  
  // Routes that don't require authentication
  const publicRoutes = ['/login', '/register', '/landing', '/', '/home', '/products', '/categories', '/product/[id]']
  
  // Routes that require authentication
  const protectedRoutes = ['/account', '/orders', '/cart', '/checkout', '/wishlist', '/reviews', '/chat', '/recommendations', '/coupons']
  
  // Check if current route is protected
  const isProtectedRoute = protectedRoutes.some(route => {
    if (route.includes('[')) {
      // Handle dynamic routes like /product/[id]
      const routePattern = route.replace('[id]', '[^/]+')
      const regex = new RegExp(`^${routePattern}$`)
      return regex.test(to.path)
    }
    return to.path.startsWith(route)
  })
  
  // Redirect to login if not authenticated and trying to access protected route
  if (!isAuthenticated.value && isProtectedRoute) {
    // Store the intended destination for redirect after login
    const redirect = to.fullPath
    return navigateTo(`/login?redirect=${encodeURIComponent(redirect)}`)
  }
  
  // Redirect authenticated users away from auth pages
  if (isAuthenticated.value && (to.path === '/login' || to.path === '/register')) {
    return navigateTo('/account')
  }
  
  // Additional role-based protection can be added here
  // For example, admin-only routes
  const adminRoutes = ['/admin']
  const isAdminRoute = adminRoutes.some(route => to.path.startsWith(route))
  
  if (isAdminRoute && user.value?.role !== 'admin') {
    // Redirect non-admin users
    return navigateTo('/account')
  }
})
