<template>
  <v-app>
    <div class="main">
      <div class="page2" data-aos="fade-right">
        <img src="../views/personal.jpg" class="image" />
      </div>
      <div class="class-det" data-aos="fade-up">
        <h1>Personal Training</h1>
        <p>
          A customized fitness program designed specifically for you , guided by a certified trainer
          to help you reach your goals efficiently and safely.
        </p>
        
        <p>1:1 Personal Training. Custom workouts. Maximum results</p>
        

        <br />
        <v-btn :color="white">Let's Train</v-btn>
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
  left: 46%;
  top: 48%;
  
  
}

.image {
  object-fit: contain;
  width: 100%; /* full width of page2 */
  height: 100%;
  margin-left: 100%;
  position: relative;
}
</style>
