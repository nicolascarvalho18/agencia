<script setup>
import { nextTick, ref } from 'vue'

const ativa = ref('development')
function moverTab(chave) {
  ativa.value = chave
  nextTick(() => document.getElementById(`tab-plano-${chave}`)?.focus())
}
const planos = {
  development: { aba: 'Desenvolvimento', tag: '01 / CONSTRUIR', titulo: 'Desenvolvimento', texto: 'Sites, aplicativos, sistemas, integrações e produtos digitais sob proposta.', link: 'Conversar sobre desenvolvimento' },
  sustentacao: { aba: 'Sustentação', tag: '02 / CUIDAR', titulo: 'Sustentação', texto: 'Manutenção, suporte e evolução de sistemas conforme o escopo contratado.', link: 'Conversar sobre sustentação' }
}
</script>

<template>
  <section class="planos-tecnologia" aria-labelledby="redesign-planos-titulo">
    <div><p class="eyebrow"><i></i> Além do marketing</p><h2 id="redesign-planos-titulo">Desenvolvimento e sustentação para cada etapa do seu produto.</h2><p>Projetos digitais são definidos em uma conversa de escopo. Cada proposta descreve entregas, responsabilidades e investimento.</p></div>
    <div class="planos-tecnologia-conteudo">
      <div class="planos-tabs" role="tablist" aria-label="Soluções digitais">
        <button v-for="(plano, chave) in planos" :key="chave" role="tab" type="button" :id="`tab-plano-${chave}`" :aria-controls="`painel-plano-${chave}`" :aria-selected="ativa === chave" :tabindex="ativa === chave ? 0 : -1" @click="ativa = chave" @keydown.right.prevent="moverTab(chave === 'development' ? 'sustentacao' : 'development')" @keydown.left.prevent="moverTab(chave === 'development' ? 'sustentacao' : 'development')" @keydown.home.prevent="moverTab('development')" @keydown.end.prevent="moverTab('sustentacao')">{{ plano.aba }}</button>
      </div>
      <article v-for="(plano, chave) in planos" v-show="ativa === chave" :key="chave" class="plano-painel" role="tabpanel" :id="`painel-plano-${chave}`" :aria-labelledby="`tab-plano-${chave}`" tabindex="0">
        <span>{{ plano.tag }}</span><h3>{{ plano.titulo }}</h3><p>{{ plano.texto }}</p><a href="#contato">{{ plano.link }} <b aria-hidden="true">↗</b></a>
      </article>
    </div>
  </section>
</template>
