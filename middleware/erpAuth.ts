// ERP auth middleware for route protection
import { useERPAuthStore } from '~/stores/erpAuthStore'

export default defineNuxtRouteMiddleware(async (to) => {
  const auth = useERPAuthStore()
  
  // Initialize auth store if not already done
  await auth.initialize()
  
  // Check if this is a worker route that requires authentication
  const workerRoutes = [
    '/worker/dashboard',
    '/worker/products/manage',
    '/worker/orders/process',
    '/worker/purchase',
    '/worker/inventory',
    '/worker/customers',
    '/worker/devices',
    '/worker/logs',
    '/worker/settings',
    '/worker/print',
    '/worker/upload'
  ]
  
  const isWorkerRoute = workerRoutes.some((route: string) => to.path.startsWith(route))
  
  if (isWorkerRoute && to.path !== '/worker/login') {
    // Check if user is authenticated as worker
    if (!auth.isWorker || !auth.workerSession?.isActive) {
      return navigateTo('/worker/login', {
        query: { redirect: to.fullPath }
      })
    }
    
    // Check session validity
    const isSessionValid = await auth.checkSessionValidity()
    if (!isSessionValid) {
      return navigateTo('/worker/login', {
        query: { redirect: to.fullPath }
      })
    }
    
    // Check required permissions for this route
    const requiredPermissions = getRequiredPermissions(to.path)
    if (requiredPermissions.length > 0 && !auth.hasAnyPermission(requiredPermissions)) {
      throw createError({
        statusCode: 403,
        statusMessage: 'Insufficient permissions'
      })
    }
    
    // Check required module access
    const requiredModule = getRequiredModule(to.path)
    if (requiredModule && !auth.canAccessModule(requiredModule)) {
      throw createError({
        statusCode: 403,
        statusMessage: 'Module access denied'
      })
    }
  }
})

// Helper function to get required permissions for a route
function getRequiredPermissions(path: string): string[] {
  const permissionMap: Record<string, string[]> = {
    '/worker/products/manage': ['product:view'],
    '/worker/products/create': ['product:edit'],
    '/worker/products/edit': ['product:edit'],
    '/worker/products/categories': ['product:category:manage'],
    '/worker/products/inventory': ['product:inventory:manage'],
    '/worker/products/pricing': ['product:pricing:manage'],
    '/worker/orders/process': ['order:view'],
    '/worker/orders/create': ['order:create'],
    '/worker/orders/edit': ['order:edit'],
    '/worker/orders/settle': ['order:settle'],
    '/worker/purchase': ['purchase:view'],
    '/worker/purchase/create': ['purchase:create'],
    '/worker/inventory': ['product:inventory:manage'],
    '/worker/customers': ['customer:view'],
    '/worker/customers/manage': ['customer:manage'],
    '/worker/devices': ['device:view'],
    '/worker/devices/manage': ['device:manage'],
    '/worker/logs': ['log:view'],
    '/worker/logs/manage': ['log:manage'],
    '/worker/settings': ['setting:view'],
    '/worker/settings/manage': ['setting:manage'],
    '/worker/upload': ['upload:file'],
    '/worker/print': ['print:document'],
    '/worker/print/templates': ['print:template'],
    '/worker/users': ['user:view'],
    '/worker/users/manage': ['user:manage']
  }
  
  // Check for exact matches first
  if (permissionMap[path]) {
    return permissionMap[path]
  }
  
  // Check for prefix matches
  for (const [route, permissions] of Object.entries(permissionMap)) {
    if (path.startsWith(route)) {
      return permissions
    }
  }
  
  return []
}

// Helper function to get required module for a route
function getRequiredModule(path: string): string | null {
  const moduleMap: Record<string, string> = {
    '/worker/products': 'product',
    '/worker/orders': 'order',
    '/worker/purchase': 'purchase',
    '/worker/inventory': 'inventory',
    '/worker/customers': 'customer',
    '/worker/devices': 'device',
    '/worker/logs': 'log',
    '/worker/settings': 'setting',
    '/worker/upload': 'upload',
    '/worker/print': 'print',
    '/worker/users': 'user',
    '/worker/currency': 'currency'
  }
  
  for (const [route, module] of Object.entries(moduleMap)) {
    if (path.startsWith(route)) {
      return module
    }
  }
  
  return null
}
