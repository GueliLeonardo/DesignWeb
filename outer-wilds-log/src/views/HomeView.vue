<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { img } from '../utils/assets'
import { usePlanetsStore } from '../stores/planetsStore'
import { useLogStore } from '../stores/logStore'
import { useExplorerStore } from '../stores/explorerStore'
import PlanetCard from '../components/PlanetCard.vue'

const planets = usePlanetsStore()
const log = useLogStore()
const explorer = useExplorerStore()

// Contagem regressiva do ciclo (22 minutos) que reinicia sozinha
const CYCLE = 22 * 60
const remaining = ref(CYCLE)
let timer

onMounted(() => {
  timer = setInterval(() => {
    remaining.value = remaining.value > 0 ? remaining.value - 1 : CYCLE
  }, 1000)
})
onBeforeUnmount(() => clearInterval(timer))

const clock = computed(() => {
  const m = String(Math.floor(remaining.value / 60)).padStart(2, '0')
  const s = String(remaining.value % 60).padStart(2, '0')
  return `${m}:${s}`
})
</script>

<template>
  <section class="hero" :style="{ backgroundImage: `linear-gradient(rgba(11,14,29,.55), rgba(11,14,29,.92)), url(${img('hero.jpg')})` }">
    <p class="muted">Bem-vindo de volta, {{ explorer.name }}.</p>
    <h1>O Sol vai explodir em <span class="clock">{{ clock }}</span></h1>
    <p class="lead">Registre o que você descobre em cada planeta antes que o ciclo recomece.</p>
    <div class="row">
      <RouterLink to="/planetas" class="btn">Explorar planetas</RouterLink>
      <RouterLink to="/diario" class="btn ghost">Abrir diário</RouterLink>
    </div>
  </section>

  <section class="stats">
    <div class="panel"><strong>{{ explorer.visitedCount }}/{{ planets.list.length }}</strong><span class="muted">planetas visitados</span></div>
    <div class="panel"><strong>{{ log.total }}</strong><span class="muted">descobertas no diário</span></div>
    <div class="panel"><strong>{{ log.confirmedCount }}</strong><span class="muted">confirmadas</span></div>
    <div class="panel"><strong>{{ explorer.loop }}</strong><span class="muted">ciclo atual</span></div>
  </section>

  <section>
    <h2>Para começar</h2>
    <div class="grid">
      <PlanetCard
        v-for="p in planets.list.slice(0, 3)"
        :key="p.id"
        :planet="p"
        :favorite="planets.isFavorite(p.id)"
        @toggle-favorite="planets.toggleFavorite"
      />
    </div>
  </section>
</template>

<style scoped>
.hero { background-size: cover; background-position: center; border: 1px solid var(--line); border-radius: var(--radius); padding: clamp(2rem, 8vw, 5rem) clamp(1.25rem, 5vw, 3rem); margin-bottom: 1.5rem; display: flex; flex-direction: column; gap: 1rem; align-items: flex-start; }
.clock { color: var(--fire); font-variant-numeric: tabular-nums; }
.lead { max-width: 52ch; font-size: 1.1rem; }
.stats { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); margin-bottom: 2rem; }
.stats .panel { display: flex; flex-direction: column; }
.stats strong { font-family: var(--font-title); font-size: 1.8rem; color: var(--teal); }
</style>
