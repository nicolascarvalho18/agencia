<script setup>
import { MOTIVOS } from '../dados/conteudo.js'
</script>

<template>
  <section class="porque" aria-labelledby="titulo-porque">
    <h2 id="titulo-porque">Por que a Ímã</h2>
    <div class="porque-grade">
      <div v-for="m in MOTIVOS" :key="m.nome">
        <h3>{{ m.nome }}</h3>
        <p>{{ m.texto }}</p>
      </div>
    </div>
    <p class="para-quem">
      Feito para comércio local, clínicas e consultórios, restaurantes, prestadores de serviço e lojas online.
    </p>
  </section>
</template>
