<template>
  <v-app>
    <v-main>
      <slot />
    </v-main>
    <v-bottom-navigation>
      <v-btn to="/landing">
        <v-icon>mdi-home</v-icon>
        <span>Home</span>
      </v-btn>
      <v-btn to="/cart">
        <v-icon>mdi-cart</v-icon>
        <span>Cart</span>
      </v-btn>
      <v-btn to="/collection">
        <v-icon>mdi-heart</v-icon>
        <span>Collection</span>
      </v-btn>
      <v-btn to="/setting">
        <v-icon>mdi-cog</v-icon>
        <span>Settings</span>
      </v-btn>
    </v-bottom-navigation>
  </v-app>
</template>
