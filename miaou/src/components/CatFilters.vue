<script setup>
defineProps({ term: { type: String, default: '' } })
const emit = defineEmits(['filter'])
const tags = ['Tous', 'Chatons', 'Roux', 'Sieste', 'Noir', 'Tigré']
</script>

<template>
  <div class="filters" aria-label="Filtrer les photos">
    <button v-for="tag in tags" :key="tag"
      :aria-pressed="tag.toLowerCase() === (term || 'Tous').toLowerCase()"
      @click="emit('filter', tag === 'Tous' ? '' : tag)">
      {{ tag }}
    </button>
  </div>
</template>
