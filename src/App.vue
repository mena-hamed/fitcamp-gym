<script setup>
import navBar from './components/nav-bar.vue'
import foot from './components/footer.vue'
</script>

<template>
  <v-app>
      <header>
      <navBar></navBar>
    </header>
   <v-main>
    <router-view></router-view>
   </v-main>
  
  <foot></foot>
  
  </v-app>
</template>

<style>

</style>
