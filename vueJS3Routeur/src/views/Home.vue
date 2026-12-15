<script setup lang="ts">
import Card from '../components/Card.vue';

</script>

<template>
  <div>
    <h1>Home</h1>
  </div>
  <Card>
    <h2>ENTER</h2>
    <button @click="$router.push(`./pokemons`)">CLIQUEZ ICI !!!</button>
  </Card>
</template>