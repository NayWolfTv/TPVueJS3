

<script setup lang="ts">
import Card from '../components/Card.vue'
import { ref } from 'vue'

const name = ref('')
const firstname = ref('')
const email = ref('')
const message = ref('')

function onSubmit() {
  console.log(name)
  console.log(firstname)
  console.log(email)
  console.log(message)
}
</script>

<template>
  <div>
    <h1>Contact</h1>
  </div>
    <form @submit.prevent="onSubmit()">
        <Card><input type="text"/></Card>
        <Card><input type="text"/></Card>
        <Card><input type="text"/></Card>
        <Card><textarea v-model="message"></textarea></Card>
  <button type="submit" action="submit">Envoyer</button>
</form>
</template>
