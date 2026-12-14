<script setup>
import { usePlanetsStore } from '../stores/planetsStore'
import { planetTypes } from '../data/planets'
import PlanetCard from '../components/PlanetCard.vue'

const planets = usePlanetsStore()
</script>

<template>
  <h1>Planetas</h1>
  <p class="muted intro">Escolha um destino. Sua busca, filtro e favoritos ficam salvos no navegador.</p>

  <div class="panel filters">
    <div class="field">
      <label for="search">Buscar</label>
      <input id="search" v-model="planets.search" placeholder="Nome ou descrição" />
    </div>
    <div class="field">
      <label for="type">Tipo</label>
      <select id="type" v-model="planets.typeFilter">
        <option value="todos">Todos</option>
        <option v-for="t in planetTypes" :key="t" :value="t">{{ t }}</option>
      </select>
    </div>
  </div>

  <div v-if="planets.filtered.length" class="grid">
    <PlanetCard
      v-for="p in planets.filtered"
      :key="p.id"
      :planet="p"
      :favorite="planets.isFavorite(p.id)"
      @toggle-favorite="planets.toggleFavorite"
    />
  </div>
  <p v-else class="empty">Nenhum planeta encontrado. Limpe a busca ou escolha outro tipo.</p>
</template>

<style scoped>
.intro { margin: 0.5rem 0 1.5rem; }
.filters { display: grid; gap: 1rem; grid-template-columns: 2fr 1fr; margin-bottom: 1.5rem; }
.filters .field { margin-bottom: 0; }
@media (max-width: 600px) { .filters { grid-template-columns: 1fr; } }
</style>
