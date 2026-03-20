import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../components/HomeView.vue'
import About from '../components/about.vue'
import story from '../components/story.vue'
import groupTraining from '../components/group.vue'
import nutrition from '../components/nutrition.vue'
import personal from '../components/personal.vue'
import online from '../components/online.vue'
import locations from '../components/locations.vue'
import academy from '../components/academy.vue'
import camps from '../components/camps.vue'
import contactUs from '../components/ContactUs.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',

      component: About,
    },
    {
      path: '/story',
      name: 'story',

      component: story,
    },
    {
      path: '/grouptraining',
      name: 'grouptraining',

      component: groupTraining,
    },
    {
      path: '/nutrition',
      name: 'nutrition',

      component: nutrition,
    },
    {
      path: '/personaltraining',
      name: 'personaltraining',

      component: personal,
    },
    {
      path: '/onlinetraining',
      name: 'onlinetraining',

      component: online,
    },
    {
      path: '/locations',
      name: 'locations',

      component: locations,
    },
    {
      path: '/academy',
      name: 'academy',

      component: academy,
    },
    {
      path: '/camps',
      name: 'camps',

      component: camps,
    },
    {
      path: '/contactUs',
      name: 'contactUs',

      component: contactUs,
    }
  ],
})

export default router
