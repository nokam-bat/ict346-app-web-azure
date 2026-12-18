<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import CatDetail from '../components/CatDetail.vue'
import ErrorMess from '../components/ErrorMess.vue'
import { getCatById, toUserError } from '../services/cats'
import { favorites } from '../services/favorites'

const props = defineProps({ id: { type: String, required: true } })
const route = useRoute()
const cat = ref(null)
const error = ref('')
const attempt = ref(0)

watch([() => props.id, attempt], async ([id], previous, onCleanup) => {
  const controller = new AbortController()
  onCleanup(() => controller.abort())
  error.value = ''
  cat.value = null
  try {
    const photo = favorites.value.find(item => item.id === id) || await getCatById(id, controller.signal)
    if (!controller.signal.aborted) cat.value = photo
  } catch (e) {
    if (!controller.signal.aborted) error.value = toUserError(e)
  }
}, { immediate: true })
</script>

<template>
  <RouterLink :to="{ name: route.query.from === 'favorites' ? 'favorites' : 'gallery',
    query: { q: route.query.q, page: route.query.page } }">Retour aux photos</RouterLink>
  <CatDetail v-if="cat" :cat="cat" />
  <ErrorMess v-else-if="error" :message="error" @retry="attempt++" />
  <p v-else role="status">Chargement de la photo…</p>
</template>
