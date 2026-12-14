<script setup>
import { useExplorerStore } from '../stores/explorerStore'

const explorer = useExplorerStore()
const links = [
  { to: '/', label: 'Início' },
  { to: '/planetas', label: 'Planetas' },
  { to: '/diario', label: 'Diário' },
  { to: '/explorador', label: 'Explorador' }
]
</script>

<template>
  <header class="header">
    <div class="container bar">
      <RouterLink to="/" class="brand">Outer Wilds <span>Diário de Bordo</span></RouterLink>
      <nav class="nav" aria-label="Navegação principal">
        <RouterLink v-for="l in links" :key="l.to" :to="l.to">{{ l.label }}</RouterLink>
      </nav>
      <span class="who">{{ explorer.name }} · ciclo {{ explorer.loop }}</span>
    </div>
  </header>
</template>

<style scoped>
.header { background: rgba(11, 14, 29, 0.9); border-bottom: 1px solid var(--line); position: sticky; top: 0; z-index: 10; backdrop-filter: blur(6px); }
.bar { display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap; padding: 0.8rem 0; }
.brand { font-family: var(--font-title); font-size: 1.25rem; color: var(--text); font-weight: 700; }
.brand span { color: var(--fire); font-weight: 400; font-size: 0.95rem; margin-left: 0.4rem; }
.brand:hover { text-decoration: none; }
.nav { display: flex; gap: 1.1rem; }
.nav a { color: var(--muted); padding-bottom: 2px; border-bottom: 2px solid transparent; }
.nav a:hover { color: var(--text); text-decoration: none; }
.nav a.router-link-exact-active,
.nav a.router-link-active:not([href='/']) { color: var(--text); border-bottom-color: var(--fire); }
.who { color: var(--teal); font-size: 0.9rem; }
</style>
