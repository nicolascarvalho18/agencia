<script setup>
import { linkWhats } from '../dados/contato.js'

const link = linkWhats('Olá! Vim pelo site da Ímã e quero conversar sobre um projeto. Este é o contexto: ')
</script>

<template>
  <section class="oferta" aria-labelledby="titulo-oferta">
    <div class="oferta-caixa">
      <div>
        <h2 id="titulo-oferta">Uma conversa para entender o desafio</h2>
        <p>
          Conte o que precisa mudar no seu negócio. A Ímã entende o contexto e conversa com você sobre as frentes e os próximos passos possíveis.
        </p>
      </div>
      <a class="botao botao-branco" :href="link" target="_blank" rel="noopener">Conversar sobre meu projeto</a>
    </div>
  </section>
</template>
