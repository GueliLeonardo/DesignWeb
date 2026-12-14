<script setup>
import { ref } from 'vue'
import { usePlanetsStore } from '../stores/planetsStore'
import { useLogStore } from '../stores/logStore'
import LogEntryForm from '../components/LogEntryForm.vue'
import LogEntryItem from '../components/LogEntryItem.vue'

const planets = usePlanetsStore()
const log = useLogStore()
const editing = ref(null)

function handleSubmit(payload) {
  if (editing.value) {
    log.update(editing.value.id, payload)
    editing.value = null
  } else {
    log.add(payload)
  }
}

function handleRemove(id) {
  if (confirm('Excluir esta descoberta do diário?')) {
    log.remove(id)
    if (editing.value?.id === id) editing.value = null
  }
}
</script>

<template>
  <h1>Diário de bordo</h1>
  <p class="muted intro">{{ log.total }} descobertas registradas, {{ log.confirmedCount }} confirmadas.</p>

  <div class="layout">
    <LogEntryForm :entry="editing" @submit="handleSubmit" @cancel="editing = null" />

    <section>
      <div class="field filter">
        <label for="filter">Filtrar por local</label>
        <select id="filter" v-model="log.planetFilter">
          <option value="todos">Todos</option>
          <option v-for="p in planets.list" :key="p.id" :value="p.id">{{ p.name }}</option>
        </select>
      </div>

      <div v-if="log.filtered.length" class="entries">
        <LogEntryItem
          v-for="e in log.filtered"
          :key="e.id"
          :entry="e"
          @toggle="log.toggleConfirmed"
          @edit="editing = $event"
          @remove="handleRemove"
        />
      </div>
      <p v-else class="empty">Seu diário está vazio. Registre a primeira descoberta no formulário.</p>
    </section>
  </div>
</template>

<style scoped>
.intro { margin: 0.5rem 0 1.5rem; }
.layout { display: grid; gap: 1.5rem; grid-template-columns: 380px 1fr; align-items: start; }
.entries { display: grid; gap: 1rem; }
.filter { max-width: 260px; }
@media (max-width: 860px) { .layout { grid-template-columns: 1fr; } }
</style>
