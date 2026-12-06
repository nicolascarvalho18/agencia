<script setup>
import { onMounted } from 'vue'
import TopoSite from './components/TopoSite.vue'
import HeroCampo from './components/HeroCampo.vue'
import FaixaServicos from './components/FaixaServicos.vue'
import DorMetodo from './components/DorMetodo.vue'
import PacotesSecao from './components/PacotesSecao.vue'
import DiagnosticoRapido from './components/DiagnosticoRapido.vue'
import CatalogoServicos from './components/CatalogoServicos.vue'
import OfertaAnalise from './components/OfertaAnalise.vue'
import ComoFunciona from './components/ComoFunciona.vue'
import PorQue from './components/PorQue.vue'
import PerguntasFrequentes from './components/PerguntasFrequentes.vue'
import ContatoSecao from './components/ContatoSecao.vue'
import RodapeSite from './components/RodapeSite.vue'
import WhatsFlutuante from './components/WhatsFlutuante.vue'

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
    <FaixaServicos />
    <DorMetodo />
    <PacotesSecao />
    <DiagnosticoRapido />
    <CatalogoServicos />
    <OfertaAnalise />
    <ComoFunciona />
    <PorQue />
    <PerguntasFrequentes />
    <ContatoSecao />
  </main>

  <RodapeSite />
  <WhatsFlutuante />
</template>
