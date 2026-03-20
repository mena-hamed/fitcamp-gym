<template>
    <div class="about">
        <div class="image">
            <img src="../views/academy.jpg" class="img">
        </div>
        <div class="story" data-aos="fade-up">
            <h1>FAST AND POWER ACADEMY</h1>
            <p>
       Fast & Power Academy is dedicated to helping athletes unlock their full potential by building strength, speed, and performance.
        We train with purpose so you can compete at your highest level.
     ​</p>
     <p> At Fast & Power Academy, we turn effort into results. Elevate your speed, boost your strength,
         and dominate your sport with elite performance training.</p>
         <p>At Fast & Power Academy, we don’t just build stronger and faster athletes—we keep them in the game. 
            Our performance training and rehabilitation programs work together to enhance performance, prevent injuries, and support full recovery.</p>
        </div>
    </div>
</template>
<style scoped>
.about {
  display: flex;
  flex-direction: row; /* ensure left-right layout */
  width: 100vw;        /* full viewport width */
  height: 100vh;       /* full viewport height */
}

.image,
.story {
  flex: 1;             /* each takes half width */
}

.img {
  width: 100%;
  height: 100%;
  object-fit: cover;   /* fills the container completely */
}

.story {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 40px;
  text-align: left;
}
</style>