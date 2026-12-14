import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { load, save } from '../utils/storage'

const KEY = 'ow:explorador'
const defaults = { name: 'Explorador', loop: 1, visited: [] }

// Store 3: perfil do explorador (nome, ciclo atual e planetas visitados)
export const useExplorerStore = defineStore('explorer', () => {
  const saved = { ...defaults, ...load(KEY, {}) }
  const name = ref(saved.name)
  const loop = ref(saved.loop)
  const visited = ref(saved.visited)

  watch([name, loop, visited], () => save(KEY, { name: name.value, loop: loop.value, visited: visited.value }), { deep: true })

  const visitedCount = computed(() => visited.value.length)
  const hasVisited = (id) => visited.value.includes(id)

  function setName(value) {
    name.value = value.trim() || defaults.name
  }

  function nextLoop() {
    loop.value += 1
  }

  function markVisited(id) {
    if (!hasVisited(id)) visited.value.push(id)
  }

  function reset() {
    name.value = defaults.name
    loop.value = defaults.loop
    visited.value = []
  }

  return { name, loop, visited, visitedCount, hasVisited, setName, nextLoop, markVisited, reset }
})
