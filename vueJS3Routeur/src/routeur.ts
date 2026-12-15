import { createRouter, createWebHistory } from 'vue-router'

import Home from './views/Home.vue'
import NotFound from './views/NotFound.vue'
import About from './views/About.vue'
import Pokemon from './views/PokemonList.vue'
import PokemonDetail from './views/PokemonDetail.vue'
import contact from './views/contact.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/about',
    name: 'About',
    component: About
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFound
  },
  {
    path: '/pokemons',
    name: 'PokemonList',
    component: Pokemon
  },
  {
  path: '/pokemon/:id',
  name: 'PokemonDetails',
  component: PokemonDetail
},
{
    path: '/contact',
  name: 'contact',
  component: contact
}
]

export default createRouter({
  history: createWebHistory(),
  routes
});