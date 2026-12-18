<script setup>
import { isFavorite, toggleFavorite } from '../services/favorites'
const props = defineProps({ cat: { type: Object, required: true } })
const emit = defineEmits(['details'])
</script>

<template>
  <article>
    <button class="picture" :aria-label="'Ouvrir la photo : ' + cat.title" @click="emit('details', props.cat.id)">
      <img :src="cat.src" :alt="cat.title" loading="lazy">
    </button>
    <button class="heart" :aria-pressed="isFavorite(cat.id)" :aria-label="'Favori : ' + cat.title"
      @click="toggleFavorite(cat)">{{ isFavorite(cat.id) ? '♥' : '♡' }}</button>
    <div class="caption"><h3>{{ cat.title }}</h3><span>{{ cat.tags.slice(0, 3).join(' · ') }}</span></div>
  </article>
</template>
