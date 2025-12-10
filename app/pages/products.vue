<template>
  <div class="products-page">
    <v-container>
      <v-row>
        <v-col cols="12">
          <v-card>
            <v-card-title class="text-h5">
              Products
            </v-card-title>
            <v-card-text>
              <p class="text-body-1 mb-4">Browse our complete product catalog.</p>
              
              <v-alert type="info" variant="tonal" class="mb-4">
                This page is under development. You'll be able to browse and search all products here.
              </v-alert>
              
              <v-btn color="primary" @click="$router.push('/')">
                Back to Home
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
.products-page {
  min-height: 100vh;
  background: #fafafa;
  padding: 20px 0;
}
</style>
