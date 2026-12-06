<script setup>
import { linkWhats } from '../dados/contato.js'

const link = linkWhats('Olá! Quero a análise gratuita do meu perfil. Meu Instagram (ou empresa no Google) é: ')
</script>

<template>
  <section class="oferta" aria-labelledby="titulo-oferta">
    <div class="oferta-caixa">
      <div>
        <h2 id="titulo-oferta">Análise gratuita do seu perfil</h2>
        <p>
          Mande o @ do seu Instagram ou o nome da sua empresa no Google. Você recebe os 3 pontos
          que mais estão travando as suas vendas e o que fazer com cada um.
        </p>
      </div>
      <a class="botao botao-branco" :href="link" target="_blank" rel="noopener">Pedir minha análise</a>
    </div>
  </section>
</template>
