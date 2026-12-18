<script setup>
import { isFavorite, toggleFavorite } from '../services/favorites'
defineProps({ cat: { type: Object, required: true } })
</script>

<template>
  <article class="portrait">
    <img :src="cat.src" :alt="cat.title">
    <div class="caption">
      <h1>{{ cat.title }}</h1>
      <p>{{ cat.tags.join(' · ') }}</p>
      <button class="plain" :aria-pressed="isFavorite(cat.id)" @click="toggleFavorite(cat)">
        {{ isFavorite(cat.id) ? '♥ Retirer des favoris' : '♡ Ajouter aux favoris' }}
      </button>
    </div>
  </article>
</template>

<style scoped>
.portrait { margin: 18px auto; max-width: 760px; }
.portrait img { display: block; width: 100%; max-height: 65vh; object-fit: contain; background: #e9dfe8; }
h1 { font: 34px Georgia, serif; margin: 0; }
</style>
