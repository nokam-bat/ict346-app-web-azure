<script setup>
import CatExplorer from '../components/CatExplorer.vue'
defineProps({ favoritesOnly: Boolean })
</script>

<template>
  <CatExplorer :favorites-only="favoritesOnly" />
</template>
