<script setup>
import { ref, reactive, computed, nextTick } from 'vue'
import { DIAGNOSTICO } from '../dados/conteudo.js'
import { linkWhats } from '../dados/contato.js'
import { REDUZIR } from '../dados/movimento.js'

const { perguntas, areasPorObjetivo, areaPorNegocio } = DIAGNOSTICO

const passo = ref(0)          // 0, 1, 2 = perguntas; 3 = resultado
const respostas = reactive({})
const textos = reactive({})
const caixaRef = ref(null)

const terminou = computed(() => passo.value >= perguntas.length)
const pergunta = computed(() => perguntas[passo.value])

const resultado = computed(() => {
  if (!terminou.value) return null
  const frentesPorMomento = {
    ideia: ['Ímã Creative — Design e comunicação', 'Ímã Development — Engenharia e produtos digitais'],
    inicio: ['Ímã Creative — Design e comunicação', 'Ímã Development — Engenharia e produtos digitais'],
    evolucao: ['Ímã Growth — Marketing e crescimento', 'Ímã Intelligence — Inteligência artificial e dados'],
    escala: ['Ímã Intelligence — Inteligência artificial e dados', 'Ímã Technology — Infraestrutura, segurança e sustentação']
  }
  const areas = [...new Set([
    ...areasPorObjetivo[respostas.objetivo],
    areaPorNegocio[respostas.negocio],
    ...frentesPorMomento[respostas.momento]
  ])].slice(0, 3)

  const mensagem =
    'Olá! Fiz o diagnóstico no site da Ímã.\n' +
    'Negócio: ' + textos.negocio + '\n' +
    'Momento: ' + textos.momento + '\n' +
    'Objetivo: ' + textos.objetivo + '\n' +
    'Frentes para conversar: ' + areas.join(', ') + '\n' +
    'Quero entender o escopo e os próximos passos.'

  return { areas, motivo: 'Estas frentes são um ponto de partida. O escopo depende do contexto e do que a empresa precisa resolver.', link: linkWhats(mensagem) }
})

function escolher(campo, valor, texto) {
  respostas[campo] = valor
  textos[campo] = texto
  setTimeout(async () => {
    passo.value++
    await nextTick()
    caixaRef.value
      ?.querySelector('.q-passo:not([hidden]) .q-opcao, .q-resultado .q-enviar')
      ?.focus({ preventScroll: true })
  }, REDUZIR ? 0 : 220)
}

function voltar() {
  if (passo.value > 0) passo.value--
}

function refazer() {
  for (const k of Object.keys(respostas)) delete respostas[k]
  passo.value = 0
}
</script>

<template>
  <section id="diagnostico" class="quiz-faixa" aria-labelledby="titulo-quiz">
    <div class="quiz">
      <div class="quiz-texto">
        <h2 id="titulo-quiz">Descubra o que o seu negócio precisa</h2>
        <p>Três perguntas para organizar seu contexto e indicar frentes que podem fazer sentido para a conversa.</p>
      </div>

      <div ref="caixaRef" class="quiz-caixa">
        <ol class="q-progresso" aria-label="Progresso">
          <li v-for="(_, i) in perguntas" :key="i" :class="{ feito: i <= passo }">
            <span class="visualmente-oculto">Pergunta {{ i + 1 }}</span>
          </li>
        </ol>

        <div
          v-if="!terminou"
          :key="'p' + passo"
          class="q-passo"
          :class="{ entra: !REDUZIR }"
        >
          <p class="q-contagem">Pergunta {{ passo + 1 }} de {{ perguntas.length }}</p>
          <h3>{{ pergunta.titulo }}</h3>
          <div class="q-opcoes">
            <button
              v-for="[valor, texto] in pergunta.opcoes"
              :key="valor"
              type="button"
              class="q-opcao"
              :class="{ escolhida: respostas[pergunta.campo] === valor }"
              @click="escolher(pergunta.campo, valor, texto)"
            >{{ texto }}</button>
          </div>
        </div>

        <div v-else key="resultado" class="q-resultado" :class="{ entra: !REDUZIR }" aria-live="polite">
          <p class="q-contagem">Seu diagnóstico</p>
          <h3>Frentes para conversar</h3>
          <p class="q-motivo">{{ resultado.motivo }}</p>
          <p class="q-rotulo">Áreas relacionadas ao seu objetivo</p>
          <ul class="q-frentes">
            <li v-for="a in resultado.areas" :key="a">{{ a }}</li>
          </ul>
          <div class="q-acoes">
            <a class="botao botao-polo q-enviar" :href="resultado.link" target="_blank" rel="noopener">
              Enviar meu contexto no WhatsApp
            </a>
            <button type="button" class="q-refazer" @click="refazer">Refazer</button>
          </div>
        </div>

        <button v-if="passo > 0 && !terminou" type="button" class="q-voltar" @click="voltar">Voltar</button>
      </div>
    </div>
  </section>
</template>
