<script setup>
import { ref } from 'vue'
import { img } from '../utils/assets'

defineProps({
  planet: { type: Object, required: true },
  favorite: { type: Boolean, default: false }
})
defineEmits(['toggle-favorite'])

const imageFailed = ref(false)
</script>

<template>
  <article class="planet" :style="{ '--planet': planet.color }">
    <RouterLink :to="`/planetas/${planet.id}`" class="media">
      <img v-if="!imageFailed" :src="img(planet.image)" :alt="planet.name" @error="imageFailed = true" />
      <span v-else class="fallback" />
    </RouterLink>
    <div class="body">
      <div class="top">
        <h3>{{ planet.name }}</h3>
        <button
          class="star"
          :class="{ on: favorite }"
          :aria-pressed="favorite"
          :aria-label="favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'"
          @click="$emit('toggle-favorite', planet.id)"
        >
          {{ favorite ? '★' : '☆' }}
        </button>
      </div>
      <span class="tag">{{ planet.type }}</span>
      <p class="muted">{{ planet.summary }}</p>
      <RouterLink :to="`/planetas/${planet.id}`" class="btn small ghost">Ver detalhes</RouterLink>
    </div>
  </article>
</template>

<style scoped>
.planet { background: var(--panel); border: 1px solid var(--line); border-left: 4px solid var(--planet); border-radius: var(--radius); overflow: hidden; display: flex; flex-direction: column; }
.media { display: block; aspect-ratio: 16 / 10; background: var(--panel-2); }
.media img { width: 100%; height: 100%; object-fit: cover; }
.fallback { display: block; width: 100%; height: 100%; background: radial-gradient(circle at 50% 50%, var(--planet), var(--panel-2) 70%); }
.body { padding: 1rem; display: flex; flex-direction: column; gap: 0.6rem; flex: 1; align-items: flex-start; }
.top { display: flex; justify-content: space-between; align-items: center; width: 100%; }
.star { background: none; border: 0; color: var(--muted); font-size: 1.4rem; cursor: pointer; }
.star.on { color: var(--fire); }
.body p { flex: 1; }
</style>
