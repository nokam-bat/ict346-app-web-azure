import { ref } from 'vue'

const key = 'ictmiaou-favoris'

function readFavorites() {
  try {
    const stored = JSON.parse(localStorage.getItem(key) || '[]')
    return Array.isArray(stored) ? stored.filter(cat => cat?.id && cat.src && Array.isArray(cat.tags)) : []
  } catch {
    return []
  }
}

export const favorites = ref(readFavorites())

export function isFavorite(id) {
  return favorites.value.some(cat => cat.id === id)
}

export function toggleFavorite(cat) {
  favorites.value = isFavorite(cat.id)
    ? favorites.value.filter(item => item.id !== cat.id)
    : [cat, ...favorites.value]
  try {
    localStorage.setItem(key, JSON.stringify(favorites.value))
  } catch {
    // Le carnet reste utilisable en mémoire lorsque le navigateur bloque le stockage.
  }
}
