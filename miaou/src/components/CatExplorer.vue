<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import CatFilters from './CatFilters.vue'
import ErrorMess from './ErrorMess.vue'
import MediaList from './MediaList.vue'
import PaginationBar from './PaginationBar.vue'
import SearchBar from './SearchBar.vue'
import { selection } from '../assets/selection'
import { favorites } from '../services/favorites'
import { localMatches, pageSize, searchCats, toUserError } from '../services/cats'

const props = defineProps({ favoritesOnly: Boolean })
const route = useRoute()
const router = useRouter()
const term = computed(() => typeof route.query.q === 'string' ? route.query.q : '')
const page = computed(() => {
  const value = Number(route.query.page)
  return Number.isSafeInteger(value) && value > 0 ? value : 1
})
const items = ref([])
const hasMore = ref(false)
const loading = ref(false)
const error = ref('')
const attempt = ref(0)
const photos = computed(() => props.favoritesOnly ? favorites.value : items.value)

function browse(q, nextPage = 1) {
  router.push({ name: 'gallery', query: { q: q || undefined, page: nextPage > 1 ? nextPage : undefined } })
}

function details(id) {
  router.push({ name: 'cat', params: { id }, query: { ...route.query, from: route.name } })
}

function randomPhoto() {
  const index = Math.floor(Math.random() * photos.value.length)
  if (photos.value[index]) details(photos.value[index].id)
}

watch([term, page, () => props.favoritesOnly, attempt], async ([q, currentPage, onlySaved], _, onCleanup) => {
  const controller = new AbortController()
  onCleanup(() => controller.abort())
  error.value = ''
  hasMore.value = false
  loading.value = false
  if (onlySaved) return
  if (!q) {
    items.value = selection
    return
  }
  items.value = []
  loading.value = true
  try {
    const result = await searchCats(q, currentPage, controller.signal)
    if (controller.signal.aborted) return
    items.value = result.items
    hasMore.value = result.hasMore
  } catch (e) {
    if (controller.signal.aborted) return
    items.value = currentPage === 1 ? localMatches(q) : []
    error.value = toUserError(e)
  } finally {
    if (!controller.signal.aborted) loading.value = false
  }
}, { immediate: true })
</script>

<template>
  <section v-if="!favoritesOnly" class="hero">
    <div class="copy">
      <h1>Le paradis<br>des <i>chats.</i></h1>
      <p>Trouve ta prochaine photo de chat préférée.</p>
      <SearchBar :term="term" @search="browse" />
    </div>
    <figure><img :src="selection[1].src" alt="Portrait d’un chat roux"><figcaption>Un ange à moustaches ♡</figcaption></figure>
  </section>
  <section class="collection">
    <div class="row">
      <h2>{{ favoritesOnly ? 'Mes favoris' : 'Galerie de chats' }}</h2>
      <button v-if="photos.length" class="plain" @click="randomPhoto">⚄ Au hasard</button>
    </div>
    <CatFilters v-if="!favoritesOnly" :term="term" @filter="browse" />
    <ErrorMess v-if="error" :message="error" @retry="attempt++" />
    <p v-if="loading" role="status">Recherche de photos…</p>
    <MediaList v-else-if="photos.length || !error" :items="photos"
      :empty-text="favoritesOnly ? 'Ton album est vide. Touche le cœur d’une photo pour la garder.' : 'Aucune photo trouvée pour ce mot-clé.'"
      @details="details" />
    <PaginationBar v-if="!favoritesOnly && term && (hasMore || page > 1)" :page="page"
      :has-more="hasMore" :disabled="loading" @change-page="browse(term, $event)" />
  </section>
</template>
