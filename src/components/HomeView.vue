<script setup>

import slider from './slider.vue'
import page2 from './page2.vue'
import page3 from './page3.vue'
import page4 from './page4.vue'
import body_foot from './body-foot.vue'

</script>

<template>
  <v-app class="editPadding">
   
    

    <slider></slider>
    <page2></page2>
    <page3></page3>
    <page4></page4>
    <body_foot></body_foot>
    
  </v-app>
</template>

<style>
#app {
  display: flex;
  padding: 0px !important;
  max-width: 100% !important;
  
}
</style>

