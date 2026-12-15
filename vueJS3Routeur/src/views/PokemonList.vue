<script setup lang="ts">
import { ref } from 'vue'
import Card from '../components/Card.vue'

const pokemons = ref([])

function getPokemons() {
  fetch('https://pokeapi.co/api/v2/pokemon?limit=151')
    .then(response => response.json())
    .then(data => {
      pokemons.value = data.results
    })
}

getPokemons()
</script>

<template>
  <h1>Pokémons Liste</h1>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card v-for="(pokemon, index) in pokemons" :key="pokemon.name">
                <router-link :to="`/pokemon/${index + 1}`">
        {{ pokemon.name }}
            </router-link>
        </Card>
    </div>

</template>

<style scoped>
</style>