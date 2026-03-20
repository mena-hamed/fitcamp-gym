<template>
    <div class="main">
        <p >No Camps at the moment...</p>
        <br>
        <div class="notify">
        <input type="text" placeholder="email">
        <button>Notify me with newest camps</button>
        
        </div>
        <div>
            <h2>Camps Completed:</h2>
            <div class="classes">
                

      <div class="class-card" v-for="classItem in classes" :key="classItem.name">
        <h3>{{ classItem.name }}</h3>
        <p>{{ classItem.day }}</p>
        <p>{{ classItem.time }}</p>
        <p>{{ classItem.description }}</p>

        
      </div>

    </div>
        </div>
    </div>
</template>
<script setup>
import { ref } from "vue"



const classes = [
  { name: "Basketball Camp", day: "Sunday - Thursday",time:"6:00pm",description:'A 14 day basketball camp for athletes from age 7 to 14 improving their performance and speed required for their sport' },
  
]
</script>
<style scoped>
.notify{
    display: flex;
    justify-content: center;
    align-content: center;
    gap:10px;
}
.main{
    margin-top: 150px;
    
    
}
p{
    text-align: center;
}
h2{
    margin-left: 30px;
}
.main input{
    
}
.classes{
    
  display:flex;
  
  
  margin-left: 100px;
  margin-top:30px;
  margin-bottom:30px ;
  float: left;
  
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
</style>