<template>
  <div class="settings-page">
    <div class="settings-container">
      <!-- Header -->
      <header class="settings-header">
        <div class="header-content">
          <div class="header-left">
            <BaseButton variant="ghost" @click="$router.go(-1)">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              Back
            </BaseButton>
            <h1 class="page-title">App Settings</h1>
          </div>
          <div class="header-actions">
            <BaseButton @click="resetAllSettings">
              Reset to Default
            </BaseButton>
          </div>
        </div>
      </header>

      <!-- Settings Content -->
      <div class="settings-content">
        <!-- Appearance Settings -->
        <section class="settings-section">
          <h2 class="section-title">Appearance</h2>
          <div class="settings-grid">
            <div class="setting-item">
              <div class="setting-info">
                <h3>Theme</h3>
                <p>Choose your preferred color theme</p>
              </div>
              <div class="setting-control">
                <select v-model="settings.theme" @change="updateSetting('theme')" class="setting-select">
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                  <option value="auto">System</option>
                </select>
              </div>
            </div>

            <div class="setting-item">
              <div class="setting-info">
                <h3>Language</h3>
                <p>Select your preferred language</p>
              </div>
              <div class="setting-control">
                <select v-model="settings.language" @change="updateSetting('language')" class="setting-select">
                  <option value="en">English</option>
                  <option value="es">Español</option>
                  <option value="zh">中文</option>
                </select>
              </div>
            </div>

            <div class="setting-item">
              <div class="setting-info">
                <h3>Currency Display</h3>
                <p>Default currency for prices</p>
              </div>
              <div class="setting-control">
                <select v-model="settings.defaultCurrency" @change="updateSetting('defaultCurrency')" class="setting-select">
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                  <option value="CNY">CNY (¥)</option>
                  <option value="VES">VES (Bs)</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        <!-- Shopping Preferences -->
        <section class="settings-section">
          <h2 class="section-title">Shopping Preferences</h2>
          <div class="settings-grid">
            <div class="setting-item">
              <div class="setting-info">
                <h3>Auto-save Cart</h3>
                <p>Save cart items for later</p>
              </div>
              <div class="setting-control">
                <div class="toggle-switch">
                  <input 
                    id="autoSaveCart" 
                    v-model="settings.autoSaveCart" 
                    type="checkbox"
                    @change="updateSetting('autoSaveCart')"
                  />
                  <label for="autoSaveCart" class="switch"></label>
                </div>
              </div>
            </div>

            <div class="setting-item">
              <div class="setting-info">
                <h3>Quick Checkout</h3>
                <p>Enable one-click checkout</p>
              </div>
              <div class="setting-control">
                <div class="toggle-switch">
                  <input 
                    id="quickCheckout" 
                    v-model="settings.quickCheckout" 
                    type="checkbox"
                    @change="updateSetting('quickCheckout')"
                  />
                  <label for="quickCheckout" class="switch"></label>
                </div>
              </div>
            </div>

            <div class="setting-item">
              <div class="setting-info">
                <h3>Price Comparisons</h3>
                <p>Show price comparisons across currencies</p>
              </div>
              <div class="setting-control">
                <div class="toggle-switch">
                  <input 
                    id="priceComparisons" 
                    v-model="settings.priceComparisons" 
                    type="checkbox"
                    @change="updateSetting('priceComparisons')"
                  />
                  <label for="priceComparisons" class="switch"></label>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Privacy & Security -->
        <section class="settings-section">
          <h2 class="section-title">Privacy & Security</h2>
          <div class="settings-grid">
            <div class="setting-item">
              <div class="setting-info">
                <h3>Analytics Tracking</h3>
                <p>Help us improve with usage data</p>
              </div>
              <div class="setting-control">
                <div class="toggle-switch">
                  <input 
                    id="analyticsTracking" 
                    v-model="settings.analyticsTracking" 
                    type="checkbox"
                    @change="updateSetting('analyticsTracking')"
                  />
                  <label for="analyticsTracking" class="switch"></label>
                </div>
              </div>
            </div>

            <div class="setting-item">
              <div class="setting-info">
                <h3>Personalized Recommendations</h3>
                <p>Get product suggestions based on your activity</p>
              </div>
              <div class="setting-control">
                <div class="toggle-switch">
                  <input 
                    id="personalizedRecommendations" 
                    v-model="settings.personalizedRecommendations" 
                    type="checkbox"
                    @change="updateSetting('personalizedRecommendations')"
                  />
                  <label for="personalizedRecommendations" class="switch"></label>
                </div>
              </div>
            </div>

            <div class="setting-item">
              <div class="setting-info">
                <h3>Location Services</h3>
                <p>Use location for better delivery estimates</p>
              </div>
              <div class="setting-control">
                <div class="toggle-switch">
                  <input 
                    id="locationServices" 
                    v-model="settings.locationServices" 
                    type="checkbox"
                    @change="updateSetting('locationServices')"
                  />
                  <label for="locationServices" class="switch"></label>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Notifications -->
        <section class="settings-section">
          <h2 class="section-title">Notifications</h2>
          <div class="settings-grid">
            <div class="setting-item">
              <div class="setting-info">
                <h3>Push Notifications</h3>
                <p>Receive notifications in your browser</p>
              </div>
              <div class="setting-control">
                <div class="toggle-switch">
                  <input 
                    id="pushNotifications" 
                    v-model="settings.pushNotifications" 
                    type="checkbox"
                    @change="updateSetting('pushNotifications')"
                  />
                  <label for="pushNotifications" class="switch"></label>
                </div>
              </div>
            </div>

            <div class="setting-item">
              <div class="setting-info">
                <h3>Order Updates</h3>
                <p>Get notified about order status changes</p>
              </div>
              <div class="setting-control">
                <div class="toggle-switch">
                  <input 
                    id="orderUpdates" 
                    v-model="settings.orderUpdates" 
                    type="checkbox"
                    @change="updateSetting('orderUpdates')"
                  />
                  <label for="orderUpdates" class="switch"></label>
                </div>
              </div>
            </div>

            <div class="setting-item">
              <div class="setting-info">
                <h3>Promotional Alerts</h3>
                <p>Receive deals and special offers</p>
              </div>
              <div class="setting-control">
                <div class="toggle-switch">
                  <input 
                    id="promotionalAlerts" 
                    v-model="settings.promotionalAlerts" 
                    type="checkbox"
                    @change="updateSetting('promotionalAlerts')"
                  />
                  <label for="promotionalAlerts" class="switch"></label>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Data & Storage -->
        <section class="settings-section">
          <h2 class="section-title">Data & Storage</h2>
          <div class="settings-grid">
            <div class="setting-item">
              <div class="setting-info">
                <h3>Clear Cache</h3>
                <p>Free up storage space</p>
              </div>
              <div class="setting-control">
                <BaseButton variant="outline" @click="clearCache">
                  Clear Cache
                </BaseButton>
              </div>
            </div>

            <div class="setting-item">
              <div class="setting-info">
                <h3>Download Data</h3>
                <p>Get a copy of your data</p>
              </div>
              <div class="setting-control">
                <BaseButton variant="outline" @click="downloadData">
                  Download
                </BaseButton>
              </div>
            </div>

            <div class="setting-item">
              <div class="setting-info">
                <h3>Delete Account</h3>
                <p>Permanently remove your account</p>
              </div>
              <div class="setting-control">
                <BaseButton variant="outline" class="delete-button" @click="confirmDeleteAccount">
                  Delete Account
                </BaseButton>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useAppTheme } from '~/composables/useTheme'
import { useCurrencyStore } from '~/stores/currencyStore'

definePageMeta({ 
  layout: 'main'
})

const { theme, setTheme } = useAppTheme()
const currencyStore = useCurrencyStore()

// Settings state
const settings = ref({
  theme: 'light' as 'light' | 'dark' | 'auto',
  language: 'en' as 'en' | 'es' | 'zh',
  defaultCurrency: 'USD' as 'USD' | 'EUR' | 'GBP' | 'CNY' | 'VES',
  autoSaveCart: true,
  quickCheckout: false,
  priceComparisons: true,
  analyticsTracking: true,
  personalizedRecommendations: true,
  locationServices: false,
  pushNotifications: true,
  orderUpdates: true,
  promotionalAlerts: false
})

// Methods
function updateSetting(setting: keyof typeof settings.value) {
  // Save to localStorage
  localStorage.setItem('app_settings', JSON.stringify(settings.value))
  
  // Apply specific settings
  if (setting === 'theme') {
    setTheme(settings.value.theme === 'auto' ? 'light' : settings.value.theme)
  } else if (setting === 'defaultCurrency') {
    currencyStore.setCurrency(settings.value.defaultCurrency)
  }
  
  console.log(`Setting updated: ${setting} = ${settings.value[setting]}`)
}

function loadSettings() {
  const saved = localStorage.getItem('app_settings')
  if (saved) {
    settings.value = { ...settings.value, ...JSON.parse(saved) }
  }
  
  // Apply theme (convert 'auto' to 'light' for the theme system)
  const themeToApply = settings.value.theme === 'auto' ? 'light' : settings.value.theme
  setTheme(themeToApply)
}

function resetAllSettings() {
  if (confirm('Are you sure you want to reset all settings to default values?')) {
    settings.value = {
      theme: 'light',
      language: 'en',
      defaultCurrency: 'USD',
      autoSaveCart: true,
      quickCheckout: false,
      priceComparisons: true,
      analyticsTracking: true,
      personalizedRecommendations: true,
      locationServices: false,
      pushNotifications: true,
      orderUpdates: true,
      promotionalAlerts: false
    }
    
    localStorage.setItem('app_settings', JSON.stringify(settings.value))
    setTheme('light')
    currencyStore.setCurrency('USD')
    
    console.log('All settings reset to default')
  }
}

function clearCache() {
  if (confirm('Clear all cached data? This may slow down the app initially.')) {
    // Clear various caches
    localStorage.removeItem('cart_cache')
    localStorage.removeItem('products_cache')
    localStorage.removeItem('search_history')
    
    console.log('Cache cleared')
    alert('Cache cleared successfully')
  }
}

function downloadData() {
  // Create a JSON file with user data
  const userData = {
    settings: settings.value,
    currency: currencyStore.selectedCurrency,
    timestamp: new Date().toISOString()
  }
  
  const blob = new Blob([JSON.stringify(userData, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `echoo-data-${new Date().toISOString().split('T')[0]}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
  
  console.log('Data downloaded')
}

function confirmDeleteAccount() {
  const confirmed = confirm(
    'Are you sure you want to delete your account? This action cannot be undone and will permanently remove all your data.'
  )
  
  if (confirmed) {
    const doubleConfirmed = confirm(
      'This is your final warning. All your orders, addresses, and preferences will be permanently deleted. Type "DELETE" to confirm.'
    )
    
    if (doubleConfirmed) {
      console.log('Account deletion requested')
      // In a real app, this would call an API
      alert('Account deletion request submitted. You will receive an email confirmation.')
    }
  }
}

onMounted(() => {
  loadSettings()
})
</script>

<style scoped>
.settings-page {
  min-height: 100vh;
  background: #fafafa;
  padding: 20px;
}

.settings-container {
  max-width: 1000px;
  margin: 0 auto;
}

/* Header */
.settings-header {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.page-title {
  font-size: 24px;
  font-weight: 700;
  color: #000;
  margin: 0;
}

/* Settings Content */
.settings-content {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.settings-section {
  background: #fff;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.section-title {
  font-size: 20px;
  font-weight: 600;
  color: #000;
  margin: 0 0 24px 0;
  padding-bottom: 12px;
  border-bottom: 1px solid #e0e0e0;
}

.settings-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
}

.setting-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 0;
  border-bottom: 1px solid #f0f0f0;
}

.setting-item:last-child {
  border-bottom: none;
}

.setting-info {
  flex: 1;
}

.setting-info h3 {
  font-size: 16px;
  font-weight: 600;
  color: #000;
  margin: 0 0 4px 0;
}

.setting-info p {
  font-size: 14px;
  color: #666;
  margin: 0;
}

.setting-control {
  flex-shrink: 0;
  margin-left: 16px;
}

.setting-select {
  padding: 8px 12px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  background: #fff;
  cursor: pointer;
  transition: border-color 0.2s ease;
}

.setting-select:focus {
  outline: none;
  border-color: #000;
}

/* Toggle Switch */
.toggle-switch {
  position: relative;
}

.switch {
  position: relative;
  display: inline-block;
  width: 48px;
  height: 24px;
  background: #ccc;
  border-radius: 24px;
  cursor: pointer;
  transition: background 0.3s ease;
}

.switch::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 20px;
  height: 20px;
  background: #fff;
  border-radius: 50%;
  transition: transform 0.3s ease;
}

input[type="checkbox"] {
  display: none;
}

input[type="checkbox"]:checked + .switch {
  background: #000;
}

input[type="checkbox"]:checked + .switch::after {
  transform: translateX(24px);
}

/* Delete button styling */
.delete-button {
  border-color: #ef4444 !important;
  color: #ef4444 !important;
}

.delete-button:hover {
  background: #ef4444 !important;
  color: #fff !important;
  border-color: #ef4444 !important;
}

/* Responsive */
@media (max-width: 768px) {
  .settings-page {
    padding: 16px;
  }
  
  .settings-header {
    padding: 20px;
  }
  
  .header-content {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
  
  .settings-section {
    padding: 24px;
  }
  
  .settings-grid {
    grid-template-columns: 1fr;
  }
  
  .setting-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  
  .setting-control {
    margin-left: 0;
    align-self: flex-end;
  }
}

@media (max-width: 480px) {
  .page-title {
    font-size: 20px;
  }
  
  .section-title {
    font-size: 18px;
  }
  
  .setting-info h3 {
    font-size: 14px;
  }
  
  .setting-info p {
    font-size: 13px;
  }
}

/* Dark mode */
@media (prefers-color-scheme: dark) {
  .dark .settings-page {
    background: #121212;
  }
  
  .dark .settings-header,
  .dark .settings-section {
    background: #1e1e1e;
    border-color: #333;
  }
  
  .dark .page-title,
  .dark .section-title,
  .dark .setting-info h3 {
    color: #fff;
  }
  
  .dark .setting-info p {
    color: #ccc;
  }
  
  .dark .setting-item {
    border-color: #333;
  }
  
  .dark .setting-select {
    background: #2a2a2a;
    border-color: #444;
    color: #fff;
  }
  
  .dark .setting-select:focus {
    border-color: #fff;
  }
  
  .dark .switch {
    background: #444;
  }
  
  .dark .switch::after {
    background: #fff;
  }
}
</style>
