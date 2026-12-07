<script setup>
import { onMounted } from 'vue'
import TopoSite from './components/TopoSite.vue'
import HeroCampo from './components/HeroCampo.vue'
import PacotesSecao from './components/PacotesSecao.vue'
import DiagnosticoRapido from './components/DiagnosticoRapido.vue'
import CatalogoServicos from './components/CatalogoServicos.vue'
import PerguntasFrequentes from './components/PerguntasFrequentes.vue'
import ContatoSecao from './components/ContatoSecao.vue'
import RodapeSite from './components/RodapeSite.vue'
import WhatsFlutuante from './components/WhatsFlutuante.vue'
import IdentitySections from './components/IdentitySections.vue'
import PlanosTecnologia from './components/PlanosTecnologia.vue'

onMounted(() => {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => document.documentElement.classList.add('carregado'))
  })
})
</script>

<template>
  <a class="skip" href="#conteudo">Pular para o conteúdo</a>
  <TopoSite />

  <main id="conteudo">
    <HeroCampo />
    <IdentitySections part="top" />
    <CatalogoServicos />
    <IdentitySections part="proof" />
    <section class="redesign-planos" aria-label="Planos e soluções digitais">
      <PacotesSecao />
      <PlanosTecnologia />
    </section>
    <div class="redesign-diagnostico"><DiagnosticoRapido /></div>
    <IdentitySections part="institutional" />
    <PerguntasFrequentes />
    <IdentitySections part="cta" />
    <ContatoSecao />
  </main>

  <RodapeSite />
  <WhatsFlutuante />
</template>
