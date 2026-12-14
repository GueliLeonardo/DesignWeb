<script setup>
import { ref } from 'vue'
import { usePlanetsStore } from '../stores/planetsStore'
import { useLogStore } from '../stores/logStore'
import { useExplorerStore } from '../stores/explorerStore'

const planets = usePlanetsStore()
const log = useLogStore()
const explorer = useExplorerStore()
const nameInput = ref(explorer.name)
const saved = ref(false)

function saveName() {
  explorer.setName(nameInput.value)
  nameInput.value = explorer.name
  saved.value = true
  setTimeout(() => (saved.value = false), 2000)
}

function resetAll() {
  if (confirm('Apagar perfil, favoritos e diário? Essa ação não pode ser desfeita.')) {
    explorer.reset()
    planets.clearFavorites()
    log.clear()
    nameInput.value = explorer.name
  }
}
</script>

<template>
  <h1>Explorador</h1>

  <div class="layout">
    <section class="panel">
      <h2>Perfil</h2>
      <form @submit.prevent="saveName">
        <div class="field">
          <label for="name">Seu nome de Hearthian</label>
          <input id="name" v-model="nameInput" maxlength="24" />
        </div>
        <div class="row">
          <button class="btn" type="submit">Salvar nome</button>
          <span v-if="saved" class="ok" role="status">Nome salvo.</span>
        </div>
      </form>

      <h2 class="space">Ciclo</h2>
      <p>Você está no ciclo <strong>{{ explorer.loop }}</strong>.</p>
      <button class="btn ghost space-sm" @click="explorer.nextLoop()">Começar novo ciclo</button>
    </section>

    <section class="panel">
      <h2>Planetas visitados ({{ explorer.visitedCount }}/{{ planets.list.length }})</h2>
      <ul class="chips">
        <li v-for="p in planets.list" :key="p.id" class="tag" :class="{ off: !explorer.hasVisited(p.id) }">{{ p.name }}</li>
      </ul>

      <h2 class="space">Favoritos</h2>
      <ul v-if="planets.favoriteList.length" class="favs">
        <li v-for="p in planets.favoriteList" :key="p.id">
          <RouterLink :to="`/planetas/${p.id}`">{{ p.name }}</RouterLink>
          <button class="btn small ghost" @click="planets.toggleFavorite(p.id)">Remover</button>
        </li>
      </ul>
      <p v-else class="muted">Nenhum favorito ainda. Use a estrela nos cartões de planeta.</p>
    </section>
  </div>

  <section class="panel danger-zone">
    <h2>Zona de risco</h2>
    <p class="muted">Apaga tudo o que foi salvo neste navegador.</p>
    <button class="btn danger space-sm" @click="resetAll">Apagar todos os dados</button>
  </section>
</template>

<style scoped>
.layout { display: grid; gap: 1.5rem; grid-template-columns: 1fr 1fr; margin: 1.5rem 0; }
.space { margin-top: 1.5rem; }
.space-sm { margin-top: 0.75rem; }
.ok { color: var(--teal); }
.chips { list-style: none; display: flex; flex-wrap: wrap; gap: 0.5rem; }
.tag.off { border-color: var(--line); color: var(--muted); }
.favs { list-style: none; display: grid; gap: 0.5rem; }
.favs li { display: flex; justify-content: space-between; align-items: center; }
.danger-zone { border-color: var(--danger); }
@media (max-width: 760px) { .layout { grid-template-columns: 1fr; } }
</style>
