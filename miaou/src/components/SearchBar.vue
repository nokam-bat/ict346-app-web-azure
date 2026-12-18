<script setup>
import { ref, watch } from 'vue'
const props = defineProps({ term: { type: String, default: '' } })
const emit = defineEmits(['search'])
const query = ref(props.term)
watch(() => props.term, term => { query.value = term })
</script>

<template>
  <form role="search" @submit.prevent="emit('search', query.trim())">
    <input v-model="query" type="search" aria-label="Rechercher un chat par mot-clé"
      placeholder="Chaton, roux, sieste…" maxlength="65">
    <button type="submit">Rechercher</button>
  </form>
</template>
