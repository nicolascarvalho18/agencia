<script setup>
import { PACOTES } from '../dados/conteudo.js'
import { linkWhats } from '../dados/contato.js'

const link = (nome) => linkWhats('Olá! Vim pelo site da Ímã e tenho interesse no pacote ' + nome + '.')
</script>

<template>
  <section id="pacotes" class="pacotes" aria-labelledby="titulo-pacotes">
    <div class="pacotes-cabeca">
      <h2 id="titulo-pacotes">Pacotes de marketing digital</h2>
      <p>
        Combinações de serviços de marketing para quem quer organizar essa frente. Para projetos de design, software ou tecnologia, peça uma proposta pelo formulário.
      </p>
    </div>

    <div class="pacotes-grade">
      <article
        v-for="p in PACOTES"
        :key="p.nome"
        class="pacote"
        :class="{ 'pacote-destaque': p.destaque }"
      >
        <p v-if="p.destaque" class="pacote-selo">{{ p.destaque }}</p>
        <h3>{{ p.nome }}</h3>
        <p class="pacote-para">{{ p.para }}</p>
        <ul>
          <li v-for="item in p.itens" :key="item">{{ item }}</li>
        </ul>
        <a
          class="botao"
          :class="p.destaque ? 'botao-polo' : 'botao-contorno'"
          :href="link(p.nome)"
          target="_blank"
          rel="noopener"
        >Quero o {{ p.nome }}</a>
      </article>
    </div>

    <p class="pacotes-nota">
      Quando houver mídia paga, o investimento em anúncios é feito diretamente nas plataformas e fica separado do valor de gestão.
    </p>
  </section>
</template>
