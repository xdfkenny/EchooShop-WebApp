<template>
  <div class="account-settings-page">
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
            <h1 class="page-title">Account Settings</h1>
          </div>
        </div>
      </header>

      <!-- Settings Content -->
      <div class="settings-content">
        <!-- Navigation Tabs -->
        <div class="settings-nav">
          <div class="nav-tabs">
            <button 
              v-for="tab in tabs" 
              :key="tab.id"
              :class="['nav-tab', { active: activeTab === tab.id }]"
              @click="activeTab = tab.id"
            >
              <component :is="tab.icon" class="tab-icon" />
              {{ tab.label }}
            </button>
          </div>
        </div>

        <!-- Tab Content -->
        <div class="settings-main">
          <!-- Profile Tab -->
          <div v-if="activeTab === 'profile'" class="tab-content">
            <div class="settings-section">
              <h2 class="section-title">Profile Information</h2>
              <p class="section-description">Update your personal information and profile details.</p>
              
              <form @submit.prevent="updateProfile" class="profile-form">
                <div class="form-grid">
                  <div class="form-group">
                    <label for="firstName">First Name</label>
                    <input 
                      id="firstName"
                      v-model="profileForm.firstName" 
                      type="text" 
                      class="form-input"
                      required
                    />
                  </div>
                  
                  <div class="form-group">
                    <label for="lastName">Last Name</label>
                    <input 
                      id="lastName"
                      v-model="profileForm.lastName" 
                      type="text" 
                      class="form-input"
                      required
                    />
                  </div>
                </div>
                
                <div class="form-group">
                  <label for="email">Email Address</label>
                  <input 
                    id="email"
                    v-model="profileForm.email" 
                    type="email" 
                    class="form-input"
                    required
                  />
                </div>
                
                <div class="form-group">
                  <label for="phone">Phone Number</label>
                  <input 
                    id="phone"
                    v-model="profileForm.phone" 
                    type="tel" 
                    class="form-input"
                  />
                </div>
                
                <div class="form-actions">
                  <BaseButton type="submit" :loading="isUpdating">
                    Save Changes
                  </BaseButton>
                  <BaseButton variant="outline" @click="resetProfileForm">
                    Cancel
                  </BaseButton>
                </div>
              </form>
            </div>
          </div>

          <!-- Security Tab -->
          <div v-if="activeTab === 'security'" class="tab-content">
            <div class="settings-section">
              <h2 class="section-title">Security Settings</h2>
              <p class="section-description">Manage your password and security preferences.</p>
              
              <div class="security-options">
                <div class="security-item">
                  <div class="security-info">
                    <h3>Change Password</h3>
                    <p>Update your account password regularly for security.</p>
                  </div>
                  <BaseButton @click="showPasswordForm = !showPasswordForm">
                    Change Password
                  </BaseButton>
                </div>
                
                <div v-if="showPasswordForm" class="password-form">
                  <form @submit.prevent="changePassword">
                    <div class="form-group">
                      <label for="currentPassword">Current Password</label>
                      <input 
                        id="currentPassword"
                        v-model="passwordForm.currentPassword" 
                        type="password" 
                        class="form-input"
                        required
                      />
                    </div>
                    
                    <div class="form-group">
                      <label for="newPassword">New Password</label>
                      <input 
                        id="newPassword"
                        v-model="passwordForm.newPassword" 
                        type="password" 
                        class="form-input"
                        required
                      />
                    </div>
                    
                    <div class="form-group">
                      <label for="confirmPassword">Confirm New Password</label>
                      <input 
                        id="confirmPassword"
                        v-model="passwordForm.confirmPassword" 
                        type="password" 
                        class="form-input"
                        required
                      />
                    </div>
                    
                    <div class="form-actions">
                      <BaseButton type="submit" :loading="isChangingPassword">
                        Update Password
                      </BaseButton>
                      <BaseButton variant="outline" @click="showPasswordForm = false">
                        Cancel
                      </BaseButton>
                    </div>
                  </form>
                </div>
                
                <div class="security-item">
                  <div class="security-info">
                    <h3>Two-Factor Authentication</h3>
                    <p>Add an extra layer of security to your account.</p>
                  </div>
                  <div class="toggle-switch">
                    <input 
                      id="twoFactor" 
                      v-model="securitySettings.twoFactorEnabled" 
                      type="checkbox"
                      @change="toggleTwoFactor"
                    />
                    <label for="twoFactor" class="switch"></label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Addresses Tab -->
          <div v-if="activeTab === 'addresses'" class="tab-content">
            <div class="settings-section">
              <div class="section-header">
                <div>
                  <h2 class="section-title">Shipping Addresses</h2>
                  <p class="section-description">Manage your shipping and billing addresses.</p>
                </div>
                <BaseButton @click="showAddressForm = true">
                  Add Address
                </BaseButton>
              </div>
              
              <div v-if="addresses.length === 0" class="empty-state">
                <div class="empty-icon">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                    <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                  </svg>
                </div>
                <h3>No addresses saved</h3>
                <p>Add your first shipping address to get started</p>
              </div>
              
              <div v-else class="addresses-list">
                <div v-for="address in addresses" :key="address.id" class="address-card">
                  <div class="address-content">
                    <div class="address-header">
                      <h3>{{ address.type }}</h3>
                      <span v-if="address.isDefault" class="default-badge">Default</span>
                    </div>
                    <div class="address-details">
                      <p>{{ address.street }}</p>
                      <p>{{ address.city }}, {{ address.state }} {{ address.zipCode }}</p>
                      <p>{{ address.country }}</p>
                      <p>{{ address.phone }}</p>
                    </div>
                  </div>
                  <div class="address-actions">
                    <BaseButton variant="ghost" size="sm" @click="editAddress(address)">
                      Edit
                    </BaseButton>
                    <BaseButton variant="ghost" size="sm" @click="deleteAddress(address.id)">
                      Delete
                    </BaseButton>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Notifications Tab -->
          <div v-if="activeTab === 'notifications'" class="tab-content">
            <div class="settings-section">
              <h2 class="section-title">Notification Preferences</h2>
              <p class="section-description">Choose how you want to receive updates and alerts.</p>
              
              <div class="notification-options">
                <div class="notification-item">
                  <div class="notification-info">
                    <h3>Email Notifications</h3>
                    <p>Receive order updates, promotions, and account alerts via email.</p>
                  </div>
                  <div class="toggle-switch">
                    <input 
                      id="emailNotifications" 
                      v-model="notificationSettings.email" 
                      type="checkbox"
                      @change="updateNotificationSettings"
                    />
                    <label for="emailNotifications" class="switch"></label>
                  </div>
                </div>
                
                <div class="notification-item">
                  <div class="notification-info">
                    <h3>SMS Notifications</h3>
                    <p>Get text messages for important order updates and delivery alerts.</p>
                  </div>
                  <div class="toggle-switch">
                    <input 
                      id="smsNotifications" 
                      v-model="notificationSettings.sms" 
                      type="checkbox"
                      @change="updateNotificationSettings"
                    />
                    <label for="smsNotifications" class="switch"></label>
                  </div>
                </div>
                
                <div class="notification-item">
                  <div class="notification-info">
                    <h3>Marketing Emails</h3>
                    <p>Receive special offers, new product announcements, and promotions.</p>
                  </div>
                  <div class="toggle-switch">
                    <input 
                      id="marketingEmails" 
                      v-model="notificationSettings.marketing" 
                      type="checkbox"
                      @change="updateNotificationSettings"
                    />
                    <label for="marketingEmails" class="switch"></label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, h } from 'vue'
import { useUser } from '~/composables/useUser'

definePageMeta({ 
  layout: 'main'
})

const { user, updateProfile: updateUserProfile, changePassword: changeUserPassword } = useUser()

// State
const activeTab = ref('profile')
const isUpdating = ref(false)
const isChangingPassword = ref(false)
const showPasswordForm = ref(false)
const showAddressForm = ref(false)

// Tabs configuration
const tabs = ref([
  {
    id: 'profile',
    label: 'Profile',
    icon: 'UserIcon'
  },
  {
    id: 'security',
    label: 'Security',
    icon: 'ShieldIcon'
  },
  {
    id: 'addresses',
    label: 'Addresses',
    icon: 'LocationIcon'
  },
  {
    id: 'notifications',
    label: 'Notifications',
    icon: 'BellIcon'
  }
])

// Profile form
const profileForm = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: ''
})

// Password form
const passwordForm = ref({
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
})

// Security settings
const securitySettings = ref({
  twoFactorEnabled: false
})

// Notification settings
const notificationSettings = ref({
  email: true,
  sms: false,
  marketing: true
})

// Addresses
const addresses = ref([
  {
    id: 1,
    type: 'Home',
    street: '123 Main Street',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    country: 'United States',
    phone: '+1 234 567 8900',
    isDefault: true
  }
])

// Icons (simple SVG components)
const UserIcon = () => h('svg', { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none' }, [
  h('path', { d: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round' })
])

const ShieldIcon = () => h('svg', { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none' }, [
  h('path', { d: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round' })
])

const LocationIcon = () => h('svg', { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none' }, [
  h('path', { d: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round' }),
  h('path', { d: 'M15 11a3 3 0 11-6 0 3 3 0 016 0z', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round' })
])

const BellIcon = () => h('svg', { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none' }, [
  h('path', { d: 'M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round' })
])

// Methods
function initializeProfileForm() {
  if (user.value) {
    profileForm.value = {
      firstName: user.value.firstName || '',
      lastName: user.value.lastName || '',
      email: user.value.email || '',
      phone: user.value.phone || ''
    }
  }
}

async function updateProfile() {
  isUpdating.value = true
  try {
    await updateUserProfile(profileForm.value)
    // Show success message
    console.log('Profile updated successfully')
  } catch (error) {
    console.error('Failed to update profile:', error)
  } finally {
    isUpdating.value = false
  }
}

function resetProfileForm() {
  initializeProfileForm()
}

async function changePassword() {
  if (passwordForm.value.newPassword !== passwordForm.value.confirmPassword) {
    console.error('Passwords do not match')
    return
  }
  
  isChangingPassword.value = true
  try {
    await changeUserPassword(passwordForm.value.currentPassword, passwordForm.value.newPassword)
    showPasswordForm.value = false
    passwordForm.value = { currentPassword: '', newPassword: '', confirmPassword: '' }
    console.log('Password changed successfully')
  } catch (error) {
    console.error('Failed to change password:', error)
  } finally {
    isChangingPassword.value = false
  }
}

function toggleTwoFactor() {
  console.log('Two-factor authentication toggled:', securitySettings.value.twoFactorEnabled)
}

function updateNotificationSettings() {
  console.log('Notification settings updated:', notificationSettings.value)
}

function editAddress(address: any) {
  console.log('Edit address:', address)
}

function deleteAddress(addressId: number) {
  console.log('Delete address:', addressId)
}

onMounted(() => {
  initializeProfileForm()
  
  // Check for tab parameter in URL
  const urlParams = new URLSearchParams(window.location.search)
  const tabParam = urlParams.get('tab')
  if (tabParam && tabs.value.some(tab => tab.id === tabParam)) {
    activeTab.value = tabParam
  }
})
</script>

<style scoped>
.account-settings-page {
  min-height: 100vh;
  background: #fafafa;
  padding: 20px;
}

.settings-container {
  max-width: 1200px;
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
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 24px;
}

/* Navigation */
.settings-nav {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  height: fit-content;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.nav-tabs {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.nav-tab {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border: none;
  background: transparent;
  color: #666;
  font-size: 14px;
  font-weight: 500;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.nav-tab:hover {
  background: #f5f5f5;
  color: #000;
}

.nav-tab.active {
  background: #000;
  color: #fff;
}

.tab-icon {
  width: 20px;
  height: 20px;
}

/* Main Content */
.settings-main {
  background: #fff;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.tab-content {
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Section Styles */
.settings-section {
  margin-bottom: 32px;
}

.section-title {
  font-size: 20px;
  font-weight: 600;
  color: #000;
  margin: 0 0 8px 0;
}

.section-description {
  font-size: 14px;
  color: #666;
  margin: 0 0 24px 0;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24px;
}

/* Forms */
.profile-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  font-size: 14px;
  font-weight: 500;
  color: #000;
}

.form-input {
  padding: 12px 16px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  transition: border-color 0.2s ease;
}

.form-input:focus {
  outline: none;
  border-color: #000;
}

.form-actions {
  display: flex;
  gap: 12px;
  margin-top: 8px;
}

/* Security Options */
.security-options {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.security-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
}

.security-info h3 {
  font-size: 16px;
  font-weight: 600;
  color: #000;
  margin: 0 0 4px 0;
}

.security-info p {
  font-size: 14px;
  color: #666;
  margin: 0;
}

.password-form {
  margin-top: 20px;
  padding: 20px;
  background: #f9f9f9;
  border-radius: 8px;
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

/* Addresses */
.addresses-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.address-card {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 20px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
}

.address-content {
  flex: 1;
}

.address-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.address-header h3 {
  font-size: 16px;
  font-weight: 600;
  color: #000;
  margin: 0;
}

.default-badge {
  padding: 2px 8px;
  background: #10b981;
  color: #fff;
  font-size: 12px;
  font-weight: 500;
  border-radius: 12px;
}

.address-details p {
  font-size: 14px;
  color: #666;
  margin: 0 0 4px 0;
}

.address-actions {
  display: flex;
  gap: 8px;
}

/* Notifications */
.notification-options {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.notification-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
}

.notification-info h3 {
  font-size: 16px;
  font-weight: 600;
  color: #000;
  margin: 0 0 4px 0;
}

.notification-info p {
  font-size: 14px;
  color: #666;
  margin: 0;
}

/* Empty State */
.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #666;
}

.empty-icon {
  margin-bottom: 16px;
  color: #ccc;
}

.empty-state h3 {
  font-size: 18px;
  color: #000;
  margin: 0 0 8px 0;
}

.empty-state p {
  margin: 0;
}

/* Responsive */
@media (max-width: 968px) {
  .settings-content {
    grid-template-columns: 1fr;
  }
  
  .settings-nav {
    order: 2;
  }
  
  .settings-main {
    order: 1;
  }
  
  .nav-tabs {
    flex-direction: row;
    overflow-x: auto;
  }
  
  .form-grid {
    grid-template-columns: 1fr;
  }
  
  .security-item,
  .notification-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
  
  .address-card {
    flex-direction: column;
    gap: 16px;
  }
  
  .address-actions {
    width: 100%;
    justify-content: flex-end;
  }
}

@media (max-width: 640px) {
  .account-settings-page {
    padding: 16px;
  }
  
  .settings-header {
    padding: 20px;
  }
  
  .settings-main {
    padding: 24px;
  }
  
  .header-left {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  
  .page-title {
    font-size: 20px;
  }
  
  .form-actions {
    flex-direction: column;
  }
}

/* Dark mode */
@media (prefers-color-scheme: dark) {
  .dark .account-settings-page {
    background: #121212;
  }
  
  .dark .settings-header,
  .dark .settings-nav,
  .dark .settings-main,
  .dark .security-item,
  .dark .notification-item,
  .dark .address-card {
    background: #1e1e1e;
    border-color: #333;
  }
  
  .dark .page-title,
  .dark .section-title,
  .dark .security-info h3,
  .dark .notification-info h3,
  .dark .address-header h3 {
    color: #fff;
  }
  
  .dark .section-description,
  .dark .security-info p,
  .dark .notification-info p,
  .dark .address-details p {
    color: #ccc;
  }
  
  .dark .nav-tab {
    color: #ccc;
  }
  
  .dark .nav-tab:hover {
    background: #2a2a2a;
    color: #fff;
  }
  
  .dark .nav-tab.active {
    background: #fff;
    color: #000;
  }
  
  .dark .form-input {
    background: #2a2a2a;
    border-color: #444;
    color: #fff;
  }
  
  .dark .form-input:focus {
    border-color: #fff;
  }
  
  .dark .password-form {
    background: #2a2a2a;
  }
  
  .dark .switch {
    background: #444;
  }
  
  .dark .switch::after {
    background: #fff;
  }
}
</style>
