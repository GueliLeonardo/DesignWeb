<script setup>
import { computed } from 'vue'
import { usePlanetsStore } from '../stores/planetsStore'

const props = defineProps({ entry: { type: Object, required: true } })
defineEmits(['toggle', 'edit', 'remove'])

const planets = usePlanetsStore()
const planet = computed(() => planets.getById(props.entry.planetId))
const date = computed(() => new Date(props.entry.createdAt).toLocaleDateString('pt-BR'))
</script>

<template>
  <article class="entry" :class="{ confirmed: entry.confirmed }" :style="{ '--planet': planet?.color }">
    <div class="head">
      <h3>{{ entry.title }}</h3>
      <span class="tag">{{ planet?.name ?? 'Local desconhecido' }}</span>
    </div>
    <p>{{ entry.text }}</p>
    <div class="foot">
      <span class="muted">{{ date }}</span>
      <div class="row">
        <button class="btn small ghost" @click="$emit('toggle', entry.id)">
          {{ entry.confirmed ? 'Desmarcar confirmação' : 'Confirmar' }}
        </button>
        <button class="btn small ghost" @click="$emit('edit', entry)">Editar</button>
        <button class="btn small danger" @click="$emit('remove', entry.id)">Excluir</button>
      </div>
    </div>
  </article>
</template>

<style scoped>
.entry { background: var(--panel); border: 1px solid var(--line); border-left: 4px solid var(--planet, var(--line)); border-radius: var(--radius); padding: 1rem 1.25rem; }
.entry.confirmed { border-color: var(--teal); border-left-color: var(--teal); }
.head { display: flex; justify-content: space-between; align-items: center; gap: 1rem; margin-bottom: 0.5rem; }
.foot { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.75rem; margin-top: 0.9rem; font-size: 0.85rem; }
</style>
