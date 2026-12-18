<script setup>
import MediaCard from './MediaCard.vue'
defineProps({ items: { type: Array, required: true }, emptyText: String })
defineEmits(['details'])
</script>

<template>
  <div v-if="items.length" class="grid">
    <MediaCard v-for="cat in items" :key="cat.id" :cat="cat" @details="$emit('details', $event)" />
  </div>
  <p v-else role="status">{{ emptyText }}</p>
</template>
