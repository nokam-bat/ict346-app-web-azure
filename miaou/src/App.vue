<script setup>
import { favorites } from './services/favorites'
</script>

<template>
  <header>
    <RouterLink class="brand" to="/"><span aria-hidden="true">☁</span> ICT<span class="pink">Miaou</span></RouterLink>
    <nav aria-label="Navigation principale">
      <RouterLink to="/">Galerie</RouterLink>
      <RouterLink to="/favoris">Mes favoris ♡ <small>{{ favorites.length }}</small></RouterLink>
    </nav>
  </header>
  <main><RouterView /></main>
  <footer>ICTMiaou <span>Photos · Unsplash et CATAAS</span></footer>
</template>

<style scoped>
nav a { padding: 7px 12px; border-radius: 22px; text-decoration: none; color: inherit; }
.router-link-exact-active:not(.brand) { background: #f4e9ef; }
@media (max-width: 540px) { nav a { padding: 6px; font-size: 14px; } }
</style>
