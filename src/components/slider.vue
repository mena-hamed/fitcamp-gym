<template>
  <div class="slider">
    <v-carousel height="500" 
    show-arrows="hover" 
    :interval="3000"
    cycle hide-delimiter-background>
      <v-carousel-item v-for="(image, i) in images" :key="i">
        <img :src="image"  class="carousel-img" />
      </v-carousel-item>
    </v-carousel>
  </div>
</template>
<script setup>
const images = [
  new URL('../views/img1.jpg', import.meta.url).href,
  new URL('../views/img2.jpg', import.meta.url).href,
  new URL('../views/img3.jpg', import.meta.url).href,
]
</script>

<style scoped>
.slider {
  margin-top: 120px;
  width: 100vw;
  height: 500px;
}
.carousel-img {
  width: 100vw;
  height: 500px; 
  object-fit: cover; 
  display: block;
}
</style>
