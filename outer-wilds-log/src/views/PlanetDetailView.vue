<script setup>
import { ref, computed, watchEffect } from 'vue'
import { useRouter } from 'vue-router'
import { img } from '../utils/assets'
import { usePlanetsStore } from '../stores/planetsStore'
import { useLogStore } from '../stores/logStore'
import { useExplorerStore } from '../stores/explorerStore'

const props = defineProps({ id: { type: String, required: true } })

const router = useRouter()
const planets = usePlanetsStore()
const log = useLogStore()
const explorer = useExplorerStore()
const imageFailed = ref(false)

const planet = computed(() => planets.getById(props.id))
const entries = computed(() => log.byPlanet(props.id))

watchEffect(() => {
  if (!planet.value) {
    router.replace('/planetas')
    return
  }
  imageFailed.value = false
  explorer.markVisited(planet.value.id)
})
</script>

<template>
  <template v-if="planet">
    <RouterLink to="/planetas" class="back">Voltar para planetas</RouterLink>

    <section class="detail" :style="{ '--planet': planet.color }">
      <div class="media">
        <img v-if="!imageFailed" :src="img(planet.image)" :alt="planet.name" @error="imageFailed = true" />
        <span v-else class="fallback" />
      </div>
      <div class="info">
        <span class="tag">{{ planet.type }}</span>
        <h1>{{ planet.name }}</h1>
        <p>{{ planet.description }}</p>
        <p class="muted">Nível de perigo: {{ '●'.repeat(planet.danger) }}{{ '○'.repeat(5 - planet.danger) }}</p>
        <p class="tip"><strong>Dica:</strong> {{ planet.curiosity }}</p>
        <div class="row">
          <button class="btn" @click="planets.toggleFavorite(planet.id)">
            {{ planets.isFavorite(planet.id) ? 'Remover dos favoritos' : 'Favoritar' }}
          </button>
          <RouterLink to="/diario" class="btn ghost">Registrar descoberta</RouterLink>
        </div>
      </div>
    </section>

    <section>
      <h2>Suas descobertas aqui</h2>
      <ul v-if="entries.length" class="list">
        <li v-for="e in entries" :key="e.id" class="panel">
          <strong>{{ e.title }}</strong>
          <p class="muted">{{ e.text }}</p>
        </li>
      </ul>
      <p v-else class="empty">Você ainda não registrou nada sobre este lugar.</p>
    </section>
  </template>
</template>

<style scoped>
.back { display: inline-block; margin-bottom: 1rem; }
.detail { display: grid; gap: 2rem; grid-template-columns: 1fr 1fr; margin-bottom: 2.5rem; }
.media { border: 1px solid var(--line); border-top: 4px solid var(--planet); border-radius: var(--radius); overflow: hidden; background: var(--panel-2); min-height: 260px; }
.media img { width: 100%; height: 100%; object-fit: cover; }
.fallback { display: block; width: 100%; height: 100%; min-height: 260px; background: radial-gradient(circle, var(--planet), var(--panel-2) 70%); }
.info { display: flex; flex-direction: column; gap: 0.9rem; align-items: flex-start; }
.tip { border-left: 3px solid var(--fire); padding-left: 0.8rem; }
.list { list-style: none; display: grid; gap: 0.75rem; }
@media (max-width: 760px) { .detail { grid-template-columns: 1fr; } }
</style>
