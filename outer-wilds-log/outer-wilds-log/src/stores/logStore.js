import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { load, save } from '../utils/storage'

const KEY = 'ow:diario'

// Store 2: entradas do diário de bordo (CRUD completo)
export const useLogStore = defineStore('log', () => {
  const entries = ref(load(KEY, []))
  const planetFilter = ref('todos')

  watch(entries, (value) => save(KEY, value), { deep: true })

  const filtered = computed(() =>
    planetFilter.value === 'todos' ? entries.value : entries.value.filter((e) => e.planetId === planetFilter.value)
  )
  const total = computed(() => entries.value.length)
  const confirmedCount = computed(() => entries.value.filter((e) => e.confirmed).length)

  const byPlanet = (planetId) => entries.value.filter((e) => e.planetId === planetId)

  function add({ title, text, planetId }) {
    entries.value.unshift({
      id: Date.now(),
      title,
      text,
      planetId,
      confirmed: false,
      createdAt: new Date().toISOString()
    })
  }

  function update(id, changes) {
    const entry = entries.value.find((e) => e.id === id)
    if (entry) Object.assign(entry, changes)
  }

  function toggleConfirmed(id) {
    const entry = entries.value.find((e) => e.id === id)
    if (entry) entry.confirmed = !entry.confirmed
  }

  function remove(id) {
    entries.value = entries.value.filter((e) => e.id !== id)
  }

  function clear() {
    entries.value = []
  }

  return { entries, planetFilter, filtered, total, confirmedCount, byPlanet, add, update, toggleConfirmed, remove, clear }
})
