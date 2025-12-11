<template>
  <div class="register-page">
    <div class="register-container">
      <div class="register-card">
        <header class="register-header">
          <div class="logo">
            <img src="/logo.png" alt="Echoo" class="logo-image" />
          </div>
          <h1 class="register-title">Create Account</h1>
          <p class="register-subtitle">Join us today and start shopping</p>
        </header>

        <form @submit.prevent="handleRegister" class="register-form">
          <!-- Username Field -->
          <div class="form-group">
            <label for="username">Username</label>
            <div class="input-wrapper">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" class="input-icon">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="12" cy="7" r="4" stroke="currentColor" stroke-width="2"/>
              </svg>
              <input 
                id="username"
                v-model="form.username" 
                type="text" 
                placeholder="Choose a username"
                :class="{ 'error': errors.username }"
                required
              />
            </div>
            <span v-if="errors.username" class="error-message">{{ errors.username }}</span>
          </div>

          <!-- Full Name Field -->
          <div class="form-group">
            <label for="fullName">Full Name</label>
            <div class="input-wrapper">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" class="input-icon">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="12" cy="7" r="4" stroke="currentColor" stroke-width="2"/>
              </svg>
              <input 
                id="fullName"
                v-model="form.fullName" 
                type="text" 
                placeholder="Enter your full name"
                :class="{ 'error': errors.fullName }"
                required
              />
            </div>
            <span v-if="errors.fullName" class="error-message">{{ errors.fullName }}</span>
          </div>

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

          <!-- Password Fields -->
          <div class="form-row">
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
                  placeholder="Create a password"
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
              <div class="password-requirements">
                <p>Password must contain:</p>
                <ul>
                  <li :class="{ 'valid': form.password.length >= 8 }">At least 8 characters</li>
                  <li :class="{ 'valid': /[A-Z]/.test(form.password) }">One uppercase letter</li>
                  <li :class="{ 'valid': /[a-z]/.test(form.password) }">One lowercase letter</li>
                  <li :class="{ 'valid': /\d/.test(form.password) }">One number</li>
                </ul>
              </div>
            </div>
            <div class="form-group">
              <label for="confirmPassword">Confirm Password</label>
              <div class="input-wrapper">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" class="input-icon">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" stroke="currentColor" stroke-width="2"/>
                  <path d="M7 11V7a5 5 0 0110 0v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
                <input 
                  id="confirmPassword"
                  v-model="form.confirmPassword" 
                  :type="showConfirmPassword ? 'text' : 'password'"
                  placeholder="Confirm your password"
                  :class="{ 'error': errors.confirmPassword }"
                  required
                />
                <button 
                  type="button" 
                  @click="showConfirmPassword = !showConfirmPassword"
                  class="password-toggle"
                >
                  <svg v-if="showConfirmPassword" width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                  </svg>
                  <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    <circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/>
                  </svg>
                </button>
              </div>
              <span v-if="errors.confirmPassword" class="error-message">{{ errors.confirmPassword }}</span>
            </div>
          </div>

          <!-- Phone Field -->
          <div class="form-group">
            <label for="phone">Phone Number (Optional)</label>
            <div class="input-wrapper">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" class="input-icon">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <input 
                id="phone"
                v-model="form.phone" 
                type="tel" 
                placeholder="Enter your phone number"
              />
            </div>
          </div>

          <!-- Terms and Conditions -->
          <div class="form-group">
            <label class="checkbox-label">
              <input 
                type="checkbox" 
                v-model="form.agreeToTerms"
                :class="{ 'error': errors.agreeToTerms }"
              />
              <span class="checkmark"></span>
              I agree to the <NuxtLink to="/terms" class="link">Terms of Service</NuxtLink> and <NuxtLink to="/privacy" class="link">Privacy Policy</NuxtLink>
            </label>
            <span v-if="errors.agreeToTerms" class="error-message">{{ errors.agreeToTerms }}</span>
          </div>

          <!-- Marketing Emails -->
          <div class="form-group">
            <label class="checkbox-label">
              <input type="checkbox" v-model="form.subscribeToNewsletter" />
              <span class="checkmark"></span>
              Send me special offers and promotions via email
            </label>
          </div>

          <!-- Register Button -->
          <BaseButton 
            type="submit" 
            fullWidth 
            size="lg"
            :loading="isLoading"
            class="register-button"
          >
            Create Account
          </BaseButton>

          <!-- Error Message -->
          <div v-if="registerError" class="error-alert">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="#ef4444" stroke-width="2"/>
              <line x1="15" y1="9" x2="9" y2="15" stroke="#ef4444" stroke-width="2"/>
              <line x1="9" y1="9" x2="15" y2="15" stroke="#ef4444" stroke-width="2"/>
            </svg>
            {{ registerError }}
          </div>
        </form>

        <!-- Divider -->
        <div class="divider">
          <span>OR</span>
        </div>

        <!-- Social Registration -->
        <div class="social-register">
          <BaseButton variant="outline" fullWidth class="social-button google">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Sign up with Google
          </BaseButton>

          <BaseButton variant="outline" fullWidth class="social-button facebook">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" fill="#1877F2"/>
            </svg>
            Sign up with Facebook
          </BaseButton>
        </div>

        <!-- Login Link -->
        <div class="login-link">
          <span>Already have an account?</span>
          <NuxtLink to="/login" class="link">
            Sign in
          </NuxtLink>
        </div>
      </div>

      <!-- Right Side - Benefits -->
      <div class="benefits-section">
        <div class="benefits-content">
          <h2>Join Echoo Today!</h2>
          <div class="benefits-list">
            <div class="benefit-item">
              <div class="benefit-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" stroke="#10b981" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </div>
              <div class="benefit-text">
                <h3>Exclusive Rewards</h3>
                <p>Earn points with every purchase and unlock special discounts</p>
              </div>
            </div>

            <div class="benefit-item">
              <div class="benefit-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="#10b981" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </div>
              <div class="benefit-text">
                <h3>Personalized Experience</h3>
                <p>Get recommendations tailored to your preferences</p>
              </div>
            </div>

            <div class="benefit-item">
              <div class="benefit-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="#10b981" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </div>
              <div class="benefit-text">
                <h3>Early Access</h3>
                <p>Be the first to know about new products and sales</p>
              </div>
            </div>

            <div class="benefit-item">
              <div class="benefit-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" stroke="#10b981" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </div>
              <div class="benefit-text">
                <h3>Secure Account</h3>
                <p>Your information is always safe and protected</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { navigateTo } from '#app'
import { useUser } from '~/composables/useUser'

definePageMeta({ layout: 'blank' })

const { register, isLoading, error, clearError } = useUser()

const showPassword = ref(false)
const showConfirmPassword = ref(false)
const registerError = ref('')

const form = reactive({
  username: '',
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
  phone: '',
  agreeToTerms: false,
  subscribeToNewsletter: false
})

const errors = reactive({
  username: '',
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
  agreeToTerms: ''
})

function validateForm() {
  // Reset errors
  Object.keys(errors).forEach(key => {
    (errors as any)[key] = ''
  })

  let isValid = true

  // Username validation
  if (!form.username.trim()) {
    errors.username = 'Username is required'
    isValid = false
  } else if (form.username.length < 3) {
    errors.username = 'Username must be at least 3 characters'
    isValid = false
  }

  // Full Name validation
  if (!form.fullName.trim()) {
    errors.fullName = 'Full name is required'
    isValid = false
  }

  // Email validation
  if (!form.email) {
    errors.email = 'Email is required'
    isValid = false
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Please enter a valid email address'
    isValid = false
  }

  // Password validation
  if (!form.password) {
    errors.password = 'Password is required'
    isValid = false
  } else if (form.password.length < 8) {
    errors.password = 'Password must be at least 8 characters'
    isValid = false
  } else if (!/[A-Z]/.test(form.password)) {
    errors.password = 'Password must contain at least one uppercase letter'
    isValid = false
  } else if (!/[a-z]/.test(form.password)) {
    errors.password = 'Password must contain at least one lowercase letter'
    isValid = false
  } else if (!/\d/.test(form.password)) {
    errors.password = 'Password must contain at least one number'
    isValid = false
  }

  // Confirm Password validation
  if (!form.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password'
    isValid = false
  } else if (form.password !== form.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match'
    isValid = false
  }

  // Terms validation
  if (!form.agreeToTerms) {
    errors.agreeToTerms = 'You must agree to terms and conditions'
    isValid = false
  }

  return isValid
}

async function handleRegister() {
  if (!validateForm()) return

  registerError.value = ''
  clearError()

  try {
    const result = await register({
      username: form.username,
      name: form.fullName,
      email: form.email,
      password: form.password,
      phone: form.phone,
      subscribeToNewsletter: form.subscribeToNewsletter
    })
    
    if (result.success) {
      // Redirect to home page after successful registration and auto-login
      navigateTo('/home')
    } else {
      registerError.value = result.error || 'Registration failed'
    }
  } catch (error: any) {
    registerError.value = error.message || 'An error occurred during registration. Please try again.'
  }
}
</script>

<style scoped>
.register-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.register-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  max-width: 1200px;
  width: 100%;
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.register-card {
  padding: 48px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.register-header {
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

.register-title {
  font-size: 28px;
  font-weight: 700;
  color: #000;
  margin: 0 0 8px 0;
}

.register-subtitle {
  font-size: 16px;
  color: #666;
  margin: 0;
}

.register-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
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

.password-requirements {
  margin-top: 8px;
  padding: 12px;
  background: #f9f9f9;
  border-radius: 6px;
  font-size: 12px;
}

.password-requirements p {
  margin: 0 0 8px 0;
  color: #666;
  font-weight: 500;
}

.password-requirements ul {
  margin: 0;
  padding-left: 16px;
  list-style: none;
}

.password-requirements li {
  margin-bottom: 4px;
  color: #999;
  position: relative;
}

.password-requirements li::before {
  content: '○';
  margin-right: 8px;
}

.password-requirements li.valid {
  color: #10b981;
}

.password-requirements li.valid::before {
  content: '✓';
  color: #10b981;
}

.checkbox-label {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 14px;
  color: #333;
  cursor: pointer;
  line-height: 1.4;
}

.checkbox-label input[type="checkbox"] {
  width: 16px;
  height: 16px;
  accent-color: #000;
  margin-top: 2px;
  flex-shrink: 0;
}

.checkbox-label input[type="checkbox"].error {
  accent-color: #ef4444;
}

.link {
  color: #000;
  text-decoration: none;
  font-weight: 500;
}

.link:hover {
  text-decoration: underline;
}

.register-button {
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

.social-register {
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

.login-link {
  text-align: center;
  margin-top: 24px;
  font-size: 14px;
  color: #666;
}

.login-link .link {
  color: #000;
  text-decoration: none;
  font-weight: 600;
  margin-left: 4px;
}

.login-link .link:hover {
  text-decoration: underline;
}

/* Benefits Section */
.benefits-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.benefits-content {
  color: #fff;
  max-width: 400px;
}

.benefits-content h2 {
  font-size: 32px;
  font-weight: 700;
  margin: 0 0 32px 0;
}

.benefits-list {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.benefit-item {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.benefit-icon {
  width: 48px;
  height: 48px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.benefit-text h3 {
  font-size: 18px;
  font-weight: 600;
  margin: 0 0 4px 0;
}

.benefit-text p {
  font-size: 14px;
  opacity: 0.9;
  margin: 0;
  line-height: 1.5;
}

/* Responsive */
@media (max-width: 968px) {
  .register-container {
    grid-template-columns: 1fr;
    max-width: 500px;
  }
  
  .benefits-section {
    display: none;
  }
  
  .register-card {
    padding: 32px 24px;
  }
  
  .form-row {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .register-page {
    padding: 16px;
  }
  
  .register-card {
    padding: 24px 16px;
  }
  
  .register-title {
    font-size: 24px;
  }
}

/* Dark mode */
@media (prefers-color-scheme: dark) {
  .register-container {
    background: #1e1e1e;
  }
  
  .register-title {
    color: #fff;
  }
  
  .register-subtitle {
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
  
  .password-requirements {
    background: #2a2a2a;
  }
  
  .password-requirements p {
    color: #ccc;
  }
  
  .checkbox-label {
    color: #ccc;
  }
  
  .divider span {
    background: #1e1e1e;
    color: #ccc;
  }
  
  .login-link {
    color: #ccc;
  }
  
  .login-link .link {
    color: #fff;
  }
}
</style>
