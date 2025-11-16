<template>
  <div class="login-page">
    <div class="login-container">
      <div class="login-card">
        <header class="login-header">
          <div class="logo">
            <img src="/logo.png" alt="Echoo" class="logo-image" />
          </div>
          <h1 class="login-title">Welcome Back</h1>
          <p class="login-subtitle">Sign in to your account to continue</p>
        </header>

        <form @submit.prevent="handleLogin" class="login-form">
          <!-- Email Field -->
          <div class="form-group">
            <label for="email">Email Address</label>
            <div class="input-wrapper">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" class="input-icon">
                <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <input 
                id="email"
                v-model="form.email" 
                type="email" 
                placeholder="Enter your email"
                :class="{ 'error': errors.email }"
                required
              />
            </div>
            <span v-if="errors.email" class="error-message">{{ errors.email }}</span>
          </div>

          <!-- Password Field -->
          <div class="form-group">
            <label for="password">Password</label>
            <div class="input-wrapper">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" class="input-icon">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" stroke="currentColor" stroke-width="2"/>
                <path d="M7 11V7a5 5 0 0110 0v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <input 
                id="password"
                v-model="form.password" 
                :type="showPassword ? 'text' : 'password'"
                placeholder="Enter your password"
                :class="{ 'error': errors.password }"
                required
              />
              <button 
                type="button" 
                @click="showPassword = !showPassword"
                class="password-toggle"
              >
                <svg v-if="showPassword" width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
                <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                  <circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/>
                </svg>
              </button>
            </div>
            <span v-if="errors.password" class="error-message">{{ errors.password }}</span>
          </div>

          <!-- Remember Me & Forgot Password -->
          <div class="form-options">
            <label class="checkbox-label">
              <input type="checkbox" v-model="form.rememberMe" />
              <span class="checkmark"></span>
              Remember me
            </label>
            <NuxtLink to="/forgot-password" class="forgot-link">
              Forgot password?
            </NuxtLink>
          </div>

          <!-- Login Button -->
          <BaseButton 
            type="submit" 
            fullWidth 
            size="lg"
            :loading="isLoading"
            class="login-button"
          >
            Sign In
          </BaseButton>

          <!-- Error Message -->
          <div v-if="loginError" class="error-alert">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="#ef4444" stroke-width="2"/>
              <line x1="15" y1="9" x2="9" y2="15" stroke="#ef4444" stroke-width="2"/>
              <line x1="9" y1="9" x2="15" y2="15" stroke="#ef4444" stroke-width="2"/>
            </svg>
            {{ loginError }}
          </div>
        </form>

        <!-- Divider -->
        <div class="divider">
          <span>OR</span>
        </div>

        <!-- Social Login -->
        <div class="social-login">
          <BaseButton 
            variant="outline" 
            fullWidth 
            class="social-button google"
            @click="handleSocialLogin('google')"
            :loading="isSocialLoading"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </BaseButton>

          <BaseButton 
            variant="outline" 
            fullWidth 
            class="social-button facebook"
            @click="handleSocialLogin('facebook')"
            :loading="isSocialLoading"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" fill="#1877F2"/>
            </svg>
            Continue with Facebook
          </BaseButton>

          <BaseButton 
            variant="outline" 
            fullWidth 
            class="social-button github"
            @click="handleSocialLogin('github')"
            :loading="isSocialLoading"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" fill="#333"/>
            </svg>
            Continue with GitHub
          </BaseButton>
        </div>

        <!-- Sign Up Link -->
        <div class="signup-link">
          <span>Don't have an account?</span>
          <NuxtLink to="/register" class="link">
            Sign up
          </NuxtLink>
        </div>
      </div>

      <!-- Right Side - Features -->
      <div class="features-section">
        <div class="features-content">
          <h2>Why Choose Echoo?</h2>
          <div class="features-list">
            <div class="feature-item">
              <div class="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="#10b981" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </div>
              <div class="feature-text">
                <h3>Secure Shopping</h3>
                <p>Your data is protected with industry-leading encryption</p>
              </div>
            </div>

            <div class="feature-item">
              <div class="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M13 10V3L4 14h7v7l9-11h-7z" stroke="#10b981" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </div>
              <div class="feature-text">
                <h3>Fast Delivery</h3>
                <p>Quick and reliable shipping to your doorstep</p>
              </div>
            </div>

            <div class="feature-item">
              <div class="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" stroke="#10b981" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </div>
              <div class="feature-text">
                <h3>Customer Support</h3>
                <p>24/7 support to help you with any questions</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { navigateTo, useRoute } from '#app'
import { useUser } from '~/composables/useUser'

definePageMeta({ layout: 'blank' })

const route = useRoute()
const { login, loginWithProvider, handleOAuthCallback, isLoading, error, clearError } = useUser()

const showPassword = ref(false)
const loginError = ref('')
const isSocialLoading = ref(false)

const form = reactive({
  email: '',
  password: '',
  rememberMe: false
})

const errors = reactive({
  email: '',
  password: ''
})

// Check for success message from registration
onMounted(() => {
  if (route.query.message) {
    loginError.value = route.query.message as string
  }
  
  // Check if this is an OAuth callback
  if (route.query.code || route.query.state) {
    handleOAuthCallback()
  }
  
  clearError()
})

function validateForm() {
  errors.email = ''
  errors.password = ''

  if (!form.email) {
    errors.email = 'Email is required'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Please enter a valid email address'
  }

  if (!form.password) {
    errors.password = 'Password is required'
  } else if (form.password.length < 6) {
    errors.password = 'Password must be at least 6 characters'
  }

  return !errors.email && !errors.password
}

async function handleLogin() {
  if (!validateForm()) return

  loginError.value = ''
  clearError()

  try {
    const result = await login(form.email, form.password, form.rememberMe)
    
    if (result.success) {
      // Redirect to home page
      navigateTo('/home')
    } else {
      loginError.value = result.error || 'Login failed'
    }
  } catch (error: any) {
    loginError.value = error.message || 'An error occurred. Please try again.'
  }
}

async function handleSocialLogin(provider: string) {
  isSocialLoading.value = true
  loginError.value = ''
  clearError()

  try {
    const result = await loginWithProvider(provider)
    
    if (result.success) {
      if (result.redirectUrl) {
        // Redirect to OAuth provider
        window.location.href = result.redirectUrl
      } else {
        // No redirect needed, go to home
        navigateTo('/home')
      }
    } else {
      loginError.value = result.error || `${provider} login failed`
    }
  } catch (error: any) {
    loginError.value = error.message || `An error occurred with ${provider} login. Please try again.`
  } finally {
    isSocialLoading.value = false
  }
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.login-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  max-width: 1200px;
  width: 100%;
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.login-card {
  padding: 48px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.login-header {
  text-align: center;
  margin-bottom: 32px;
}

.logo {
  margin-bottom: 24px;
}

.logo-image {
  height: 40px;
  width: auto;
}

.login-title {
  font-size: 28px;
  font-weight: 700;
  color: #000;
  margin: 0 0 8px 0;
}

.login-subtitle {
  font-size: 16px;
  color: #666;
  margin: 0;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-group label {
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

.input-wrapper {
  position: relative;
}

.input-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: #666;
  z-index: 1;
}

.input-wrapper input {
  width: 100%;
  padding: 12px 12px 12px 44px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  transition: all 0.2s ease;
}

.input-wrapper input:focus {
  outline: none;
  border-color: #000;
  box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.1);
}

.input-wrapper input.error {
  border-color: #ef4444;
}

.password-toggle {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: #666;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  transition: color 0.2s ease;
}

.password-toggle:hover {
  color: #000;
}

.error-message {
  font-size: 12px;
  color: #ef4444;
  margin-top: 4px;
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #333;
  cursor: pointer;
}

.checkbox-label input[type="checkbox"] {
  width: 16px;
  height: 16px;
  accent-color: #000;
}

.forgot-link {
  font-size: 14px;
  color: #000;
  text-decoration: none;
  font-weight: 500;
  transition: opacity 0.2s ease;
}

.forgot-link:hover {
  opacity: 0.8;
}

.login-button {
  margin-top: 8px;
}

.error-alert {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px;
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 8px;
  color: #ef4444;
  font-size: 14px;
}

.divider {
  position: relative;
  text-align: center;
  margin: 24px 0;
}

.divider::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
  background: #e0e0e0;
}

.divider span {
  background: #fff;
  padding: 0 16px;
  color: #666;
  font-size: 14px;
  position: relative;
}

.social-login {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.social-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.social-button.google:hover {
  border-color: #4285F4;
  color: #4285F4;
}

.social-button.facebook:hover {
  border-color: #1877F2;
  color: #1877F2;
}

.social-button.github:hover {
  border-color: #333;
  color: #333;
}

.signup-link {
  text-align: center;
  margin-top: 24px;
  font-size: 14px;
  color: #666;
}

.signup-link .link {
  color: #000;
  text-decoration: none;
  font-weight: 600;
  margin-left: 4px;
}

.signup-link .link:hover {
  text-decoration: underline;
}

/* Features Section */
.features-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.features-content {
  color: #fff;
  max-width: 400px;
}

.features-content h2 {
  font-size: 32px;
  font-weight: 700;
  margin: 0 0 32px 0;
}

.features-list {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.feature-item {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.feature-icon {
  width: 48px;
  height: 48px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.feature-text h3 {
  font-size: 18px;
  font-weight: 600;
  margin: 0 0 4px 0;
}

.feature-text p {
  font-size: 14px;
  opacity: 0.9;
  margin: 0;
  line-height: 1.5;
}

/* Responsive */
@media (max-width: 968px) {
  .login-container {
    grid-template-columns: 1fr;
    max-width: 500px;
  }
  
  .features-section {
    display: none;
  }
  
  .login-card {
    padding: 32px 24px;
  }
}

@media (max-width: 480px) {
  .login-page {
    padding: 16px;
  }
  
  .login-card {
    padding: 24px 16px;
  }
  
  .login-title {
    font-size: 24px;
  }
  
  .form-options {
    flex-direction: column;
    gap: 12px;
    align-items: flex-start;
  }
}

/* Dark mode */
@media (prefers-color-scheme: dark) {
  .login-container {
    background: #1e1e1e;
  }
  
  .login-title {
    color: #fff;
  }
  
  .login-subtitle {
    color: #ccc;
  }
  
  .form-group label {
    color: #ccc;
  }
  
  .input-wrapper input {
    background: #2a2a2a;
    border-color: #333;
    color: #fff;
  }
  
  .input-wrapper input:focus {
    border-color: #fff;
  }
  
  .checkbox-label {
    color: #ccc;
  }
  
  .divider span {
    background: #1e1e1e;
    color: #ccc;
  }
  
  .signup-link {
    color: #ccc;
  }
  
  .signup-link .link {
    color: #fff;
  }
}
</style>
