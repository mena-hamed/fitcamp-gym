<template>
  <v-app>
    <div class="main">
      <div class="page2">
        <img src="../views/online.jpg" class="image" data-aos="fade-left" />
      </div>
      <div class="class-det" data-aos="fade-right">
        <h1>Online Training</h1>
        <p>
          DESTINATION ANYWHERE!!!
        </p>
        
        <p>---Your goals are what we work on!</p>
        
        <p>It doesn't matter where you're pinned on the map,
             your program is customized to the convenience of your own place and time.
      </p>
        

        
        <v-btn :color="white">Schedule Now</v-btn>
      </div>
    </div>
  </v-app>
</template>

<script setup></script>

<style scoped>
.main {
  display: flex;
  align-items: center;
}
.page2 {
  width: 600px;
  height: 500px;
  margin-top: 120px;
  display: flex;
  justify-content: center;
  align-items: center;
}
h1 {
  justify-content: center;
  font-size: 50px;
}
.class-det {
  width: 450px;
  height: 350px;
  padding: 25px;
  background-color: grey;
  position: absolute;
  left: 23%;
  top: 48%;
}
.image {
  object-fit: contain;
  width: 100%; /* full width of page2 */
  height: 100%;
  margin-left: 200%;
  position: relative;
}
</style>
