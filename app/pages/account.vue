<template>
  <div class="account-page">
    <v-container>
      <v-row>
        <v-col cols="12">
          <v-card>
            <v-card-title class="text-h5">
              My Account
            </v-card-title>
            <v-card-text>
              <p class="text-body-1 mb-4">Manage your account information and view your activity.</p>
              
              <v-alert type="info" variant="tonal" class="mb-4">
                This feature is coming soon. You'll be able to view your profile, order history, and account details here.
              </v-alert>
              
              <div class="d-flex gap-2">
                <v-btn color="primary" @click="$router.push('/')">
                  Back to Home
                </v-btn>
                <v-btn variant="outlined" @click="$router.push('/account-settings')">
                  Account Settings
                </v-btn>
              </div>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'main' })
</script>

<style scoped>
.account-page {
  min-height: 100vh;
  background: #fafafa;
  padding: 20px 0;
}
</style>
