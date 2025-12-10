<template>
  <div class="account-settings">
    <v-container>
      <v-row>
        <v-col cols="12">
          <v-card>
            <v-card-title class="text-h5">
              Account Settings
            </v-card-title>
            <v-card-text>
              <p class="text-body-1 mb-4">Manage your account settings and preferences.</p>
              
              <v-alert type="info" variant="tonal" class="mb-4">
                This feature is coming soon. You'll be able to manage your profile, security settings, and preferences here.
              </v-alert>
              
              <v-btn color="primary" @click="$router.go(-1)">
                Go Back
              </v-btn>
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
.account-settings {
  min-height: 100vh;
  background: #fafafa;
  padding: 20px 0;
}
</style>
