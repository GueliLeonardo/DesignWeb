<script setup>
import { reactive, watch, computed } from 'vue'
import { usePlanetsStore } from '../stores/planetsStore'

const props = defineProps({ entry: { type: Object, default: null } })
const emit = defineEmits(['submit', 'cancel'])

const planets = usePlanetsStore()
const form = reactive({ title: '', text: '', planetId: planets.list[0].id })

watch(
  () => props.entry,
  (entry) => {
    form.title = entry?.title ?? ''
    form.text = entry?.text ?? ''
    form.planetId = entry?.planetId ?? planets.list[0].id
  },
  { immediate: true }
)

const valid = computed(() => form.title.trim().length >= 3 && form.text.trim().length >= 5)

function submit() {
  if (!valid.value) return
  emit('submit', { title: form.title.trim(), text: form.text.trim(), planetId: form.planetId })
  if (!props.entry) {
    form.title = ''
    form.text = ''
  }
}
</script>

<template>
  <form class="panel" @submit.prevent="submit">
    <h2>{{ entry ? 'Editar descoberta' : 'Nova descoberta' }}</h2>
    <div class="field">
      <label for="title">Título</label>
      <input id="title" v-model="form.title" placeholder="Ex.: Inscrição Nomai na caverna" />
    </div>
    <div class="field">
      <label for="planet">Local</label>
      <select id="planet" v-model="form.planetId">
        <option v-for="p in planets.list" :key="p.id" :value="p.id">{{ p.name }}</option>
      </select>
    </div>
    <div class="field">
      <label for="text">O que você descobriu?</label>
      <textarea id="text" v-model="form.text" />
    </div>
    <p v-if="!valid" class="muted hint">Use ao menos 3 letras no título e 5 no texto para salvar.</p>
    <div class="row">
      <button class="btn" type="submit" :disabled="!valid">{{ entry ? 'Salvar alterações' : 'Registrar' }}</button>
      <button v-if="entry" class="btn ghost" type="button" @click="emit('cancel')">Cancelar</button>
    </div>
  </form>
</template>

<style scoped>
.hint { font-size: 0.85rem; margin-bottom: 0.75rem; }
button:disabled { opacity: 0.5; cursor: not-allowed; }
</style>
