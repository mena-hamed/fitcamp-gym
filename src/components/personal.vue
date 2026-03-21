<template>
    <div>
    <div class="page">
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

     <div class="overlay">
      <div class="nutrition">
        <h1> Personal Training Programs</h1>
        <h3>A HIGH SKILLED PERSONAL TRAINER SUPERVISING EACH STEP YOU ACHIEVING
            <br></h3>
        <p>START NOW , BE PROUD LATER.

            <br>Your mindset will change.

           
        </p>
        <button @click="goToForm">Buy Your Package!!</button>

      </div>
      <div class="plans">
        <span>One month program</span>
        <span>Two Months Program</span>
        <span>Three Months Program</span>
        

      </div>
     </div>
    </div>
    <div class="form">
        <h1>Your One Step ahead, Add Your Info Now!</h1>
        <form @submit.prevent="submit" id="contact-form">
    <v-text-field
      v-model="name.value.value"
      :counter="10"
      :error-messages="name.errorMessage.value"
      label="Name"
    ></v-text-field>

    <v-text-field
      v-model="phone.value.value"
      :counter="7"
      :error-messages="phone.errorMessage.value"
      label="Phone Number"
    ></v-text-field>

    <v-text-field
      v-model="email.value.value"
      :error-messages="email.errorMessage.value"
      label="E-mail"
    ></v-text-field>

    <v-select
      v-model="select.value.value"
      :error-messages="select.errorMessage.value"
      :items="items"
      label="Select Your Membership"
    ></v-select>

    <v-checkbox
      v-model="checkbox.value.value"
      :error-messages="checkbox.errorMessage.value"
      label="Option"
      type="checkbox"
      value="1"
      indent-details
    ></v-checkbox>

    <v-btn
      class="me-4"
      type="submit"
    >
      submit
    </v-btn>

    <v-btn @click="handleReset">
      clear
    </v-btn>
  </form>
    </div>
    </div>
</template>
<script setup>
import { ref } from 'vue'
import { useField, useForm } from 'vee-validate'
const images = [
  new URL('../views/personal2.jpg', import.meta.url).href,
  
  
]

const goToForm = () => {
  const el = document.getElementById('contact-form')
  el.scrollIntoView({ behavior: 'smooth' })
}
  const { handleSubmit, handleReset } = useForm({
    validationSchema: {
      name (value) {
        if (value?.length >= 2) return true

        return 'Name needs to be at least 2 characters.'
      },
      phone (value) {
        if (/^[0-9-]{7,}$/.test(value)) return true

        return 'Phone number needs to be at least 7 digits.'
      },
      email (value) {
        if (/^[a-z.-]+@[a-z.-]+\.[a-z]+$/i.test(value)) return true

        return 'Must be a valid e-mail.'
      },
      select (value) {
        if (value) return true

        return 'Select an item.'
      },
      checkbox (value) {
        if (value === '1') return true

        return 'Must be checked.'
      },
    },
  })
  const name = useField('name')
  const phone = useField('phone')
  const email = useField('email')
  const select = useField('select')
  const checkbox = useField('checkbox')

  const items = ref([
    'One Month membership   1200L.E',
    'Two Months membership  1800L.E',
    'Three Months membership  2400L.E',
    'Six Months member ship  6200L.E',
  ])

  const submit = handleSubmit(values => {
    alert(JSON.stringify(values, null, 2))
  })
</script>



<style scooped>
.form{
    margin-top: 120px;
    position:static;
    width:70%;
    justify-content: center;
    align-content: center;
    margin-left: 20px;
    font-size: 15px;
    color: rgb(189, 189, 189);
    font-family: Arial, Helvetica, sans-serif;
    margin-bottom: 50px

}

.slider {
  margin-top: 120px;
  width: 100vw;
  height: 500px;
  position: relative;
}
.nutrition{
    margin: 20px;

}
.nutrition h1{
    font-size: 40px;
}
.nutrition button ,p{
    margin:20px 0;
}
.overlay{
    display: flex;
    position: absolute;
    left:18%;
    top:20%;
    gap: 50px;
    font-family: Arial, Helvetica, sans-serif;
    gap: 10px;
}
.plans{
    display: flex;
    gap: 10px;
}
.plans span{
    border: 1px solid white;
    font-size: 20px;
    max-width:150px;
    height: 150px;
    text-align:center;
    padding: 2px;
    font-family: Arial, Helvetica, sans-serif;
    
    
}
.carousel-img {
  width: 100vw;
  height: 500px; 
  object-fit: cover; 
  display: block;
}</style>
