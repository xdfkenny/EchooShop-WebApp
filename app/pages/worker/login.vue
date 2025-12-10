<template>
  <v-app>
    <v-main class="login-container">
      <v-container fluid class="fill-height">
        <v-row justify="center" align="center">
          <v-col cols="12" sm="8" md="6" lg="4" xl="3">
            <!-- Login Card -->
            <v-card class="login-card" elevation="8">
              <v-card-title class="text-center pa-6">
                <div class="d-flex flex-column align-center">
                  <v-avatar size="64" color="primary" class="mb-4">
                    <v-icon size="32">mdi-account-tie</v-icon>
                  </v-avatar>
                  <h1 class="text-h5 font-weight-bold">ERP Worker Login</h1>
                  <p class="text-body-2 text-medium-emphasis mt-2">
                    Enter your credentials to access the system
                  </p>
                </div>
              </v-card-title>

              <v-card-text>
                <v-form ref="formRef" @submit.prevent="handleLogin">
                  <!-- Error Alert -->
                  <v-alert
                    v-if="errorMessage"
                    type="error"
                    variant="tonal"
                    class="mb-4"
                    closable
                    @click:close="errorMessage = ''"
                  >
                    {{ errorMessage }}
                  </v-alert>

                  <!-- Success Alert -->
                  <v-alert
                    v-if="successMessage"
                    type="success"
                    variant="tonal"
                    class="mb-4"
                    closable
                    @click:close="successMessage = ''"
                  >
                    {{ successMessage }}
                  </v-alert>

                  <!-- Username Field -->
                  <v-text-field
                    v-model="credentials.username"
                    label="Username"
                    prepend-inner-icon="mdi-account"
                    variant="outlined"
                    :rules="usernameRules"
                    :disabled="isLoading"
                    class="mb-4"
                    required
                  />

                  <!-- Password Field -->
                  <v-text-field
                    v-model="credentials.password"
                    label="Password"
                    :type="showPassword ? 'text' : 'password'"
                    prepend-inner-icon="mdi-lock"
                    :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                    variant="outlined"
                    :rules="passwordRules"
                    :disabled="isLoading"
                    class="mb-6"
                    required
                    @click:append-inner="showPassword = !showPassword"
                  />

                  <!-- Remember Me -->
                  <v-checkbox
                    v-model="rememberMe"
                    label="Remember me"
                    color="primary"
                    :disabled="isLoading"
                    class="mb-4"
                  />

                  <!-- Login Button -->
                  <v-btn
                    type="submit"
                    color="primary"
                    size="large"
                    block
                    :loading="isLoading"
                    class="mb-4"
                  >
                    <v-icon start>mdi-login</v-icon>
                    Login
                  </v-btn>

                  <!-- Session Expired Notice -->
                  <v-alert
                    v-if="route.query.error === 'session_expired'"
                    type="warning"
                    variant="tonal"
                    class="mb-4"
                  >
                    Your session has expired. Please login again.
                  </v-alert>
                </v-form>
              </v-card-text>

              <v-divider />

              <v-card-actions class="pa-4">
                <v-spacer />
                <v-btn
                  variant="text"
                  prepend-icon="mdi-arrow-left"
                  @click="navigateTo('/')"
                >
                  Back to Customer Portal
                </v-btn>
              </v-card-actions>
            </v-card>

            <!-- Additional Options -->
            <div class="text-center mt-4">
              <v-btn
                variant="text"
                size="small"
                prepend-icon="mdi-help-circle"
                @click="showHelp = true"
              >
                Need Help?
              </v-btn>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </v-main>

    <!-- Help Dialog -->
    <v-dialog v-model="showHelp" max-width="500">
      <v-card>
        <v-card-title class="d-flex align-center">
          <v-icon class="mr-2">mdi-help-circle</v-icon>
          Login Help
        </v-card-title>
        <v-card-text>
          <p class="mb-3">
            <strong>Default Login Credentials:</strong>
          </p>
          <v-card variant="outlined" class="pa-3 mb-3">
            <div class="text-body-2">
              <div><strong>Username:</strong> admin</div>
              <div><strong>Password:</strong> admin123</div>
            </div>
          </v-card>
          <p class="text-body-2 text-medium-emphasis">
            These are demo credentials for testing purposes. In a production environment, 
            you would use your company-assigned credentials.
          </p>
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn @click="showHelp = false">Close</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-app>
</template>

<script setup lang="ts">
import { useERPAuthStore } from '~/stores/erpAuthStore'

// Page meta
definePageMeta({
  layout: 'blank',
  auth: false
})

// Composables
const erpAuth = useERPAuthStore()
const route = useRoute()

// State
const formRef = ref()
const credentials = ref({
  username: '',
  password: ''
})
const showPassword = ref(false)
const rememberMe = ref(false)
const isLoading = ref(false)
const errorMessage = ref('')
const successMessage = ref('')
const showHelp = ref(false)

// Form validation rules
const usernameRules = [
  (v: string) => !!v || 'Username is required',
  (v: string) => v.length >= 3 || 'Username must be at least 3 characters'
]

const passwordRules = [
  (v: string) => !!v || 'Password is required',
  (v: string) => v.length >= 6 || 'Password must be at least 6 characters'
]

// Methods
const handleLogin = async () => {
  const { valid } = await formRef.value.validate()
  if (!valid) return

  isLoading.value = true
  errorMessage.value = ''
  successMessage.value = ''

  try {
    // For demo purposes, we'll simulate login with mock data
    // In production, this would call the actual API
    const result = await mockWorkerLogin(credentials.value)
    
    if (result.success) {
      successMessage.value = 'Login successful! Redirecting...'
      
      // Redirect to intended page or dashboard
      const redirect = route.query.redirect as string || '/worker/dashboard'
      setTimeout(() => {
        navigateTo(redirect)
      }, 1500)
    } else {
      errorMessage.value = result.error || 'Login failed'
    }
  } catch (error: any) {
    errorMessage.value = error.message || 'An unexpected error occurred'
  } finally {
    isLoading.value = false
  }
}

// Mock worker login for demo
const mockWorkerLogin = async (credentials: { username: string; password: string }) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  // Demo credentials
  const validCredentials = [
    { username: 'admin', password: 'admin123', role: 'Administrator' },
    { username: 'manager', password: 'manager123', role: 'Manager' },
    { username: 'worker', password: 'worker123', role: 'Worker' }
  ]
  
  const user = validCredentials.find(
    cred => cred.username === credentials.username && cred.password === credentials.password
  )
  
  if (user) {
    // Mock successful login
    const mockWorkerSession = {
      isActive: true,
      role: user.role,
      permissions: [
        { id: '1', name: 'product:view', description: 'View products', module: 'product', action: 'view' },
        { id: '2', name: 'order:view', description: 'View orders', module: 'order', action: 'view' },
        { id: '3', name: 'customer:view', description: 'View customers', module: 'customer', action: 'view' },
        { id: '4', name: 'log:view', description: 'View logs', module: 'log', action: 'view' },
        { id: '5', name: 'setting:view', description: 'View settings', module: 'setting', action: 'view' }
      ],
      allowedModules: ['product', 'order', 'customer', 'log', 'setting'],
      secureToken: 'mock-jwt-token',
      refreshToken: 'mock-refresh-token',
      sessionExpiry: Date.now() + (60 * 60 * 1000), // 1 hour
      userId: 'worker-1',
      userName: user.role
    }
    
    // Set the auth state
    erpAuth.userType = 'worker'
    erpAuth.workerSession = mockWorkerSession
    erpAuth.saveToStorage()
    
    return { success: true }
  } else {
    return { success: false, error: 'Invalid email or password' }
  }
}

// Initialize
onMounted(() => {
  // Pre-fill with demo credentials for convenience
  credentials.value = {
    username: 'admin',
    password: 'admin123'
  }
})
</script>

<style scoped>
.login-container {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

.login-card {
  border-radius: 16px;
  backdrop-filter: blur(10px);
  background: rgba(255, 255, 255, 0.95);
}

/* Dark theme support */
.v-theme--dark .login-card {
  background: rgba(30, 30, 30, 0.95);
}

/* Animation */
.v-card {
  animation: slideUp 0.3s ease-out;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive adjustments */
@media (max-width: 600px) {
  .v-col {
    padding: 16px;
  }
  
  .login-card {
    margin: 16px;
  }
}
</style>
