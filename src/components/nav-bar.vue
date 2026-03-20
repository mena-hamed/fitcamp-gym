<script setup>

</script>

<template>
 <nav>
  <img alt="Vue logo" class="logo" src="../views/logo.png" width="100" height="100" />

  <ul>
    <li><router-link to="/">Home</router-link></li>

    <li class="dropdown">
      <router-link to="/about">About</router-link>
      <ul class="dropdown-menu">
        <li><router-link to="/story">Our Story</router-link></li>
        <li><router-link to="/story">Why FitCamp</router-link></li>
      </ul>
    </li>

    <li class="dropdown">
      Train
      <ul class="dropdown-menu">
        <li><router-link to="/grouptraining">Group Training</router-link> </li>
        <li><router-link to="/personaltraining">Personal Training</router-link> </li>
        <li><router-link to="/onlinetraining">Online Training</router-link> </li>
      </ul>
    </li>

    

    <li class="dropdown">
      Services
      <ul class="dropdown-menu">
        
        <li><router-link to="nutrition">Nutrition Plan</router-link> </li>
        
        <li><router-link to="camps">Camps</router-link></li>
      </ul>
    </li>

    <li><router-link to="academy">Academy</router-link></li>

    <li class="dropdown"><router-link to="locations">Locations</router-link>
      
      <ul class="dropdown-menu">
        <li><router-link to="locations">Smouha</router-link></li>
        <li><router-link to="locations">Abees</router-link></li>
      </ul>
    </li>

    <li><router-link to="contactUs">Contact Us</router-link></li>
  </ul>
</nav>
</template>

<style scoped>
.dropdown {
  position: relative;
}
nav {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;

  display: flex;
  justify-content: space-between;  /* logo left, links right */
  align-items: center;             /* vertical alignment */

  padding: 0 40px;
  height: 90px;
  background-color: black;
  z-index: 1000;
}
.dropdown-menu {
  position: absolute;
  top: 25px;
  left: 0;

  /*background: black;*/
  list-style: none;
  background: rgb(77, 76, 76);
  padding: 10px;
 
  

  display: none;
  flex-direction: column;
  gap: 10px;
  min-width: 150px;
}
.dropdown:hover .dropdown-menu {
  display: flex;
}
.logo {
  display: block;
}

ul {
  display: flex;
  list-style: none;
  gap: 2rem;
  margin: 0;        /* IMPORTANT */
  padding: 0;       /* IMPORTANT */
}

ul li {
  color: white;
  cursor: pointer;
  font-weight: 500;
}

ul li:hover {
  text-decoration: underline;
}


</style>
