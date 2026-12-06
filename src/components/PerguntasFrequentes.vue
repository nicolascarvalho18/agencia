<script setup>
import { PERGUNTAS } from '../dados/conteudo.js'
</script>

<template>
  <section id="perguntas" class="faq" aria-labelledby="titulo-faq">
    <h2 id="titulo-faq">Perguntas frequentes</h2>
    <div class="faq-lista">
      <details v-for="q in PERGUNTAS" :key="q.p">
        <summary>{{ q.p }}</summary>
        <p>{{ q.r }}</p>
      </details>
    </div>
  </section>
</template>
