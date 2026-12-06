<script setup>
import { ref, computed, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { AREAS } from '../dados/servicos.js'
import { linkWhats } from '../dados/contato.js'
import { REDUZIR } from '../dados/movimento.js'

const total = AREAS.reduce((soma, a) => soma + a.itens.length, 0)
const slug = (t) =>
  t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const normal = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

const ativa = ref(0)
const animando = ref(-1)
const busca = ref('')
const listaRef = ref(null)
const abasRef = ref([])
const indicador = ref({ y: 0, h: 0 })

const termo = computed(() => normal(busca.value.trim()))
const buscando = computed(() => termo.value.length > 1)

const resultados = computed(() => {
  if (!buscando.value) return null
  return AREAS.map((area) => {
    const achados = area.itens.filter((i) => normal(i).includes(termo.value))
    const porNome = achados.length === 0 && normal(area.nome).includes(termo.value)
    return { achados, porNome }
  })
})

const status = computed(() => {
  if (!resultados.value) return ''
  let servicos = 0
  let areas = 0
  resultados.value.forEach((r, i) => {
    if (r.achados.length || r.porNome) {
      areas++
      servicos += r.achados.length || AREAS[i].itens.length
    }
  })
  if (!areas) return ''
  if (servicos === 1) return '1 serviço encontrado.'
  return `${servicos} serviços encontrados em ${areas} ${areas === 1 ? 'área' : 'áreas'}.`
})

const nenhum = computed(() => resultados.value && !resultados.value.some((r) => r.achados.length || r.porNome))

function visivel(i) {
  if (!buscando.value) return i === ativa.value
  const r = resultados.value[i]
  return r.achados.length > 0 || r.porNome
}

function itensVisiveis(i) {
  if (!buscando.value) return AREAS[i].itens
  const r = resultados.value[i]
  return r.porNome ? AREAS[i].itens : r.achados
}

function moverIndicador() {
  const aba = abasRef.value[ativa.value]
  if (aba) indicador.value = { y: aba.offsetTop, h: aba.offsetHeight }
}

async function escolher(i, focar = false) {
  if (i === ativa.value) return
  ativa.value = i
  animando.value = REDUZIR ? -1 : i
  await nextTick()
  moverIndicador()
  const aba = abasRef.value[i]
  if (focar) aba.focus()

  const lista = listaRef.value
  if (lista.scrollWidth > lista.clientWidth) {
    lista.scrollTo({ left: aba.offsetLeft - 16, behavior: REDUZIR ? 'auto' : 'smooth' })
  }
  if (window.innerWidth <= 900 && !focar) {
    const painel = document.getElementById('painel-' + slug(AREAS[i].nome))
    const topo = painel.getBoundingClientRect().top
    if (topo > window.innerHeight * 0.6) {
      window.scrollTo({ top: topo + window.scrollY - 140, behavior: REDUZIR ? 'auto' : 'smooth' })
    }
  }
}

function teclado(e, i) {
  const n = AREAS.length
  const mapa = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: n - 1 }
  if (!(e.key in mapa)) return
  e.preventDefault()
  escolher((mapa[e.key] + n) % n, true)
}

const linkOrcamento = (nome) => linkWhats('Olá! Vim pelo site da Ímã e quero um orçamento de ' + nome + '.')

onMounted(() => {
  moverIndicador()
  document.fonts?.ready.then(moverIndicador)
  window.addEventListener('resize', moverIndicador)
})
onBeforeUnmount(() => window.removeEventListener('resize', moverIndicador))
</script>

<template>
  <section id="servicos" class="servicos" aria-labelledby="titulo-servicos">
    <div class="servicos-cabeca">
      <h2 id="titulo-servicos"><span class="contador">{{ total }}</span> serviços para o seu negócio crescer</h2>
      <div class="servicos-intro">
        <p>Divididos em {{ AREAS.length }} áreas. Escolha uma para ver o que está incluído ou procure pelo nome.</p>
        <label class="busca" for="busca-servico">
          <span class="visualmente-oculto">Procurar um serviço</span>
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="8.5" cy="8.5" r="6" fill="none" stroke="currentColor" stroke-width="2" />
            <path d="M13 13l5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          </svg>
          <input
            id="busca-servico"
            v-model="busca"
            type="search"
            maxlength="60"
            placeholder="Procure um serviço, ex.: Reels, SEO, chatbot"
            autocomplete="off"
          >
        </label>
        <p class="busca-status" aria-live="polite">{{ status }}</p>
      </div>
    </div>

    <div class="catalogo" :class="{ buscando }">
      <div ref="listaRef" class="frentes" role="tablist" aria-label="Áreas de serviço" aria-orientation="vertical">
        <button
          v-for="(area, i) in AREAS"
          :id="'tab-' + slug(area.nome)"
          :key="area.nome"
          :ref="(el) => (abasRef[i] = el)"
          class="frente"
          role="tab"
          :aria-controls="'painel-' + slug(area.nome)"
          :aria-selected="i === ativa ? 'true' : 'false'"
          :tabindex="i === ativa ? 0 : -1"
          @click="escolher(i)"
          @keydown="teclado($event, i)"
        >
          <span class="f-nome">{{ area.nome }}</span>
          <span class="f-qtd">{{ area.itens.length }}</span>
        </button>
        <span
          class="f-indicador"
          aria-hidden="true"
          :style="{ height: indicador.h + 'px', transform: `translateY(${indicador.y}px)` }"
        ></span>
      </div>

      <div class="paineis">
        <template v-for="(area, i) in AREAS" :key="area.nome">
          <article
            v-show="visivel(i)"
            :id="'painel-' + slug(area.nome)"
            class="painel"
            :class="{ entrando: animando === i && !buscando, 'por-nome': buscando && resultados[i].porNome }"
            role="tabpanel"
            :aria-labelledby="'tab-' + slug(area.nome)"
          >
            <div class="p-topo">
              <div class="p-titulo">
                <h3>{{ area.nome }}</h3>
                <p>{{ area.resumo }}</p>
              </div>
              <span class="p-numero" aria-hidden="true">{{ area.itens.length }}</span>
            </div>
            <ul class="p-lista">
              <li
                v-for="(item, n) in itensVisiveis(i)"
                :key="item"
                :class="{ achado: buscando && !resultados[i].porNome }"
                :style="{ '--i': n }"
              >{{ item }}</li>
            </ul>
            <div class="p-rodape">
              <p><strong>{{ area.itens.length }} serviços</strong> nesta área. Pode contratar um só ou combinar vários.</p>
              <a class="botao botao-polo" :href="linkOrcamento(area.nome)" target="_blank" rel="noopener">Pedir orçamento</a>
            </div>
          </article>
        </template>

        <div v-if="nenhum" class="busca-vazia">
          <p>Nenhum serviço com esse nome na lista.</p>
          <a class="botao botao-polo" href="#contato">Perguntar se a Ímã faz</a>
        </div>
      </div>
    </div>
  </section>
</template>
