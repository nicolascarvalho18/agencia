<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { FAIXA } from '../dados/conteudo.js'
import { REDUZIR } from '../dados/movimento.js'

const trilhoRef = ref(null)
const pausado = ref(false)
let pararTudo = () => {}

onMounted(() => {
  if (REDUZIR) return
  const trilho = trilhoRef.value
  trilho.style.animation = 'none'
  let x = 0
  let vel = 0
  let direcao = 1
  let ultimoY = window.scrollY
  let id = 0

  function aoRolar() {
    const dy = window.scrollY - ultimoY
    ultimoY = window.scrollY
    if (dy !== 0) direcao = dy > 0 ? 1 : -1
    vel = Math.max(-40, Math.min(40, vel + dy * 0.12))
  }
  window.addEventListener('scroll', aoRolar, { passive: true })

  function quadro() {
    const metade = trilho.scrollWidth / 2
    x -= (pausado.value ? 0 : 0.6 * direcao) + vel
    vel *= 0.9
    if (metade) {
      if (x <= -metade) x += metade
      if (x > 0) x -= metade
    }
    trilho.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`
    id = requestAnimationFrame(quadro)
  }
  id = requestAnimationFrame(quadro)

  pararTudo = () => {
    cancelAnimationFrame(id)
    window.removeEventListener('scroll', aoRolar)
  }
})

onBeforeUnmount(() => pararTudo())
</script>

<template>
  <div class="faixa" aria-hidden="true" @pointerenter="pausado = true" @pointerleave="pausado = false">
    <div ref="trilhoRef" class="faixa-trilho">
      <span v-for="(t, i) in [...FAIXA, ...FAIXA]" :key="i">{{ t }}</span>
    </div>
  </div>
</template>
