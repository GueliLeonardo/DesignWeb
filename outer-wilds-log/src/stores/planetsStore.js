import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { planets } from '../data/planets'
import { load, save } from '../utils/storage'

const KEY = 'ow:favoritos'

// Store 1: catálogo de planetas, busca, filtro e favoritos
export const usePlanetsStore = defineStore('planets', () => {
  const list = ref(planets)
  const favorites = ref(load(KEY, []))
  const search = ref('')
  const typeFilter = ref('todos')

  watch(favorites, (value) => save(KEY, value), { deep: true })

  const filtered = computed(() => {
    const term = search.value.trim().toLowerCase()
    return list.value.filter((p) => {
      const matchesType = typeFilter.value === 'todos' || p.type === typeFilter.value
      const matchesText = !term || p.name.toLowerCase().includes(term) || p.summary.toLowerCase().includes(term)
      return matchesType && matchesText
    })
  })

  const favoriteList = computed(() => list.value.filter((p) => favorites.value.includes(p.id)))

  const getById = (id) => list.value.find((p) => p.id === id)
  const isFavorite = (id) => favorites.value.includes(id)

  function toggleFavorite(id) {
    favorites.value = isFavorite(id) ? favorites.value.filter((f) => f !== id) : [...favorites.value, id]
  }

  function clearFavorites() {
    favorites.value = []
  }

  return { list, favorites, search, typeFilter, filtered, favoriteList, getById, isFavorite, toggleFavorite, clearFavorites }
})
