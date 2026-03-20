<template>
  <div class="group-training">
    <img src="../views/grp.jpg" class="image">
    <h1>Group Training Classes</h1>
     
    <div class="classes">

      <div class="class-card" v-for="classItem in classes" :key="classItem.name">
        <h3>{{ classItem.name }}</h3>
        <p>{{ classItem.time }}</p>

        <button @click="openModal(classItem.name)">
          Schedule
        </button>
      </div>

    </div>
      
    <!-- Modal -->
    <div v-if="showModal" class="modal-overlay">

      <div class="modal">

        <span class="close" @click="showModal=false">✖</span>

        <h2>Join {{ selectedClass }}</h2>

        <input
          type="text"
          placeholder="Your Name"
          v-model="name"
        />

        <input
          type="tel"
          placeholder="Phone Number"
          v-model="phone"
        />

        <button class="train-btn">
          Let's Train
        </button>

      </div>

    </div>

  </div>
</template>

<script setup>
import { ref } from "vue"

const showModal = ref(false)
const selectedClass = ref("")
const name = ref("")
const phone = ref("")

const classes = [
  { name: "HIIT Training", time: "Sunday - 6:00 PM" },
  { name: "Strength Training", time: "Monday - 7:00 PM" },
  { name: "Functional Fitness", time: "Wednesday - 6:30 PM" },
  { name: "Core & Abs", time: "Thursday - 5:30 PM" }
]

function openModal(className){
  selectedClass.value = className
  showModal.value = true
}
</script>

<style scoped>

.group-training{
  
  text-align:center;
  width: 100vw;
 
}
.image{
    flex: 1;
    width: 100vw;
    
  height: 100%;
  object-fit: cover;
  margin-bottom: 50px;
}
.classes{
    
  display:flex;
  flex:1;
  justify-content:center;
  gap:30px;
  flex-wrap:wrap;
  margin-top:30px;
  margin-bottom:30px ;
  
}

.class-card{
  border:1px solid #a5a4a4;
  padding:20px;
  width:200px;
  border-radius:10px;
}

.class-card button{
  margin-top:10px;
  padding:8px 16px;
  cursor:pointer;
}

/* Modal */

.modal-overlay{
  position:fixed;
  top:0;
  left:0;
  width:100vw;
  height:100%;
  background:rgba(113, 113, 113, 0.6);
  display:flex;
  justify-content:center;
  align-items:center;
}

.modal{
  background:rgb(148, 148, 148);
  padding:30px;
  width:320px;
  border-radius:10px;
  position:relative;
  display:flex;
  flex-direction:column;
  gap:15px;
}

.modal input{
  padding:10px;
  border:1px solid #ccc;
  border-radius:5px;
  background: white;
}

.train-btn{
  padding:10px;
  background:black;
  color:white;
  border:none;
  cursor:pointer;
}

.close{
  position:absolute;
  top:10px;
  right:12px;
  cursor:pointer;
  font-size:18px;
}

</style>