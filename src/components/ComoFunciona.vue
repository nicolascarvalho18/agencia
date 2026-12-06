<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { PASSOS } from '../dados/conteudo.js'

const listaRef = ref(null)
const visivel = ref(false)
let obs

onMounted(() => {
  if (!('IntersectionObserver' in window)) { visivel.value = true; return }
  obs = new IntersectionObserver((e) => {
    if (e[0].isIntersecting) { visivel.value = true; obs.disconnect() }
  }, { threshold: 0.4 })
  obs.observe(listaRef.value)
})
onBeforeUnmount(() => obs?.disconnect())
</script>

<template>
  <section id="processo" class="processo" aria-labelledby="titulo-processo">
    <h2 id="titulo-processo">Como funciona</h2>
    <ol ref="listaRef" class="passos" :class="{ visivel }">
      <li v-for="p in PASSOS" :key="p.nome">
        <h3>{{ p.nome }}</h3>
        <p>{{ p.texto }}</p>
      </li>
    </ol>
  </section>
</template>
