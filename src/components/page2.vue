<template>
  <v-app>
    <div class="main">
      <div class="page2">
        <img src="../views/refit.jpeg" class="image" data-aos="fade-right" />
      </div>
      <div class="grp">
        <img src="../views/grp.jpg" class="imge" data-aos="fade-left">
      </div>
      <div class="class-det" data-aos="fade-up">
        <h1>Group Training</h1>
        <h2>ReFit Class</h2>
        <p>A combination of your favourite calisthenics moves with medium-high intensity cardio</p>
        
        <p>
          Transform your body, recharge your energy! 🌙 Join our Ramadan Refit Class and get in
          shape now.
        </p>
        
        <p>Let’s make this Ramadan your strongest one yet!</p>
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
  height: 400px;
  padding: 25px;
  background-color: grey;
  position: absolute;
  left: 40%;
  top:48%;
  
 
}

.image {
  object-fit: contain;
  width: 200%; /* full width of page2 */
  height: 200%;
 left:270%; 
 top:-6%;
  position: relative;
 
}
.imge {
  object-fit: contain;
  width: 40%; /* full width of page2 */
  height: 40%;
   margin-left: 34%;
   margin-top:-10%;
  position: relative;
   
}

</style> 
  