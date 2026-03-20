<template>
    <div>
    <div class="foot">
        <div>
        <h1>Download Our App</h1>
        </div>
        <div>
            <h1>How To Start??</h1>
            <ol>
                <li>Download our ‘BeFit 360’ mobile application</li>
                <li>Create a free account</li>
                <li>Choose the location closest to you</li>
                <li>Check th schedule</li>
                <li>Buy one of our credit point packages</li>
                <li>Pay online through the app or on-ground at the venue.</li>
                <li>Gear up, put your Nikes on, and get ready to sweat it out!</li>
            </ol>
            <button class="schedule"><router-link to="grouptraining"> Let's Train</router-link> </button>
        </div>
        <div>

        </div>
    </div>
    <div class="footers">

    
    
    </div>
    </div >
</template>

<script setup>
const icons = [
    'mdi-facebook',
    'mdi-twitter',
    'mdi-linkedin',
    'mdi-instagram',
  ]

</script>

<style scoped>
.schedule{
    float:right;
    margin-top:5px;
    color:white;
}
.foot{
    height: 400px;
    display: flex;
    justify-content:space-around;
    margin-top: 100px;
     background-image: url('../views/footer.jpg');
    background-size: cover;        /* fills width */
  /*background-position: top;      /* start from top */
  background-repeat: no-repeat;
  background-attachment:fixed; /* default */
  font-family:sans-serif;
  font-size: 20px;
  
}
.footers{
 margin-top: 100px;
}

</style>