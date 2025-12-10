<template>
  <div class="worker-settings">
    <h1 class="text-h4 font-weight-bold mb-6">System Settings</h1>

    <v-row>
      <!-- General Settings -->
      <v-col cols="12" md="6">
        <v-card elevation="2">
          <v-card-title>General Settings</v-card-title>
          <v-card-text>
            <v-form>
              <v-text-field
                v-model="settings.siteName"
                label="Site Name"
                class="mb-4"
              />
              <v-text-field
                v-model="settings.siteEmail"
                label="Site Email"
                type="email"
                class="mb-4"
              />
              <v-textarea
                v-model="settings.siteDescription"
                label="Site Description"
                rows="3"
                class="mb-4"
              />
              <v-switch
                v-model="settings.maintenanceMode"
                label="Maintenance Mode"
                color="primary"
              />
            </v-form>
          </v-card-text>
        </v-card>
      </v-col>

      <!-- Currency Settings -->
      <v-col cols="12" md="6">
        <v-card elevation="2">
          <v-card-title>Currency Settings</v-card-title>
          <v-card-text>
            <v-form>
              <v-select
                v-model="settings.defaultCurrency"
                :items="currencyOptions"
                label="Default Currency"
                class="mb-4"
              />
              <v-text-field
                v-model="settings.exchangeRateUpdateInterval"
                label="Exchange Rate Update Interval (hours)"
                type="number"
                class="mb-4"
              />
              <v-switch
                v-model="settings.autoUpdateRates"
                label="Auto Update Exchange Rates"
                color="primary"
              />
            </v-form>
          </v-card-text>
        </v-card>
      </v-col>

      <!-- Security Settings -->
      <v-col cols="12" md="6">
        <v-card elevation="2">
          <v-card-title>Security Settings</v-card-title>
          <v-card-text>
            <v-form>
              <v-text-field
                v-model="settings.sessionTimeout"
                label="Session Timeout (minutes)"
                type="number"
                class="mb-4"
              />
              <v-text-field
                v-model="settings.maxLoginAttempts"
                label="Max Login Attempts"
                type="number"
                class="mb-4"
              />
              <v-switch
                v-model="settings.twoFactorAuth"
                label="Two-Factor Authentication"
                color="primary"
              />
              <v-switch
                v-model="settings.emailNotifications"
                label="Email Notifications"
                color="primary"
              />
            </v-form>
          </v-card-text>
        </v-card>
      </v-col>

      <!-- Backup Settings -->
      <v-col cols="12" md="6">
        <v-card elevation="2">
          <v-card-title>Backup Settings</v-card-title>
          <v-card-text>
            <v-form>
              <v-select
                v-model="settings.backupFrequency"
                :items="backupFrequencyOptions"
                label="Backup Frequency"
                class="mb-4"
              />
              <v-text-field
                v-model="settings.backupRetentionDays"
                label="Backup Retention (days)"
                type="number"
                class="mb-4"
              />
              <v-switch
                v-model="settings.autoBackup"
                label="Automatic Backup"
                color="primary"
              />
              <v-btn
                color="primary"
                prepend-icon="mdi-download"
                @click="createBackup"
                :loading="backupLoading"
              >
                Create Backup Now
              </v-btn>
            </v-form>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Save Button -->
    <div class="d-flex justify-end mt-6">
      <v-btn
        color="primary"
        size="large"
        @click="saveSettings"
        :loading="saving"
      >
        Save Settings
      </v-btn>
    </div>
  </div>
</template>

<script setup lang="ts">
// Page meta
definePageMeta({
  layout: 'worker'
})

import { useERPAuthStore } from '~/stores/erpAuthStore'

// Store
const auth = useERPAuthStore()

// State
const saving = ref(false)
const backupLoading = ref(false)

const settings = ref({
  siteName: 'Echoo Customer Portal',
  siteEmail: 'admin@echoo.com',
  siteDescription: 'Customer and ERP Management Portal',
  maintenanceMode: false,
  defaultCurrency: 'USD',
  exchangeRateUpdateInterval: 24,
  autoUpdateRates: true,
  sessionTimeout: 30,
  maxLoginAttempts: 5,
  twoFactorAuth: false,
  emailNotifications: true,
  backupFrequency: 'daily',
  backupRetentionDays: 30,
  autoBackup: true
})

const currencyOptions = [
  { title: 'USD - US Dollar', value: 'USD' },
  { title: 'EUR - Euro', value: 'EUR' },
  { title: 'GBP - British Pound', value: 'GBP' },
  { title: 'JPY - Japanese Yen', value: 'JPY' }
]

const backupFrequencyOptions = [
  { title: 'Daily', value: 'daily' },
  { title: 'Weekly', value: 'weekly' },
  { title: 'Monthly', value: 'monthly' }
]

// Methods
const saveSettings = async () => {
  saving.value = true
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    console.log('Settings saved:', settings.value)
  } catch (error) {
    console.error('Failed to save settings:', error)
  } finally {
    saving.value = false
  }
}

const createBackup = async () => {
  backupLoading.value = true
  try {
    // Simulate backup process
    await new Promise(resolve => setTimeout(resolve, 3000))
    console.log('Backup created successfully')
  } catch (error) {
    console.error('Failed to create backup:', error)
  } finally {
    backupLoading.value = false
  }
}
</script>

<style scoped>
.worker-settings {
  padding: 24px;
  min-height: 100vh;
}
</style>
