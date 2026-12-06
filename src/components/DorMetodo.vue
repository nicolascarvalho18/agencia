<script setup>
import { DORES, ETAPAS } from '../dados/conteudo.js'
</script>

<template>
  <section id="metodo" class="dor" aria-labelledby="titulo-dor">
    <div class="dor-topo">
      <h2 id="titulo-dor">Você posta, impulsiona, aparece nos stories e o WhatsApp continua parado?</h2>
      <ul class="dor-lista">
        <li v-for="d in DORES" :key="d">{{ d }}</li>
      </ul>
    </div>

    <div class="metodo">
      <p class="metodo-intro">
        Para alguém chamar no seu WhatsApp, três coisas precisam funcionar juntas. A Ímã cuida de todas elas.
      </p>
      <ol class="metodo-etapas">
        <li v-for="e in ETAPAS" :key="e.nome">
          <h3>{{ e.nome }}</h3>
          <p>{{ e.texto }}</p>
        </li>
      </ol>
      <a class="botao botao-polo" href="#contato">Quero começar</a>
    </div>
  </section>
</template>
