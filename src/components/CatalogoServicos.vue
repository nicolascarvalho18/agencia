<script setup>
import { ref, computed, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { AREAS } from '../dados/servicos.js'
import { linkWhats } from '../dados/contato.js'
import { REDUZIR } from '../dados/movimento.js'

const total = computed(() => AREAS.reduce((soma, area) => soma + area.itens.length, 0))
const slug = (texto) => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const normal = (texto = '') => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

const ativa = ref(0)
const animando = ref(-1)
const busca = ref('')
const selecionados = ref(new Set())
const frentesRef = ref([])
const indicador = ref({ y: 0, h: 0 })

const termo = computed(() => normal(busca.value.trim()))
const buscando = computed(() => termo.value.length > 1)
const quantidadeSelecionada = computed(() => selecionados.value.size)

function termosRelacionados(item) {
  const t = normal(item)
  const relacionados = []
  const regras = [
    [/site|pagina|landing|portal|web|e-commerce|marketplace/, 'website site pagina web loja online'],
    [/aplicativo|android|ios|flutter|react native|multiplataforma/, 'app aplicativo mobile celular play store'],
    [/anuncio|ads|trafego|campanha|midia/, 'publicidade anuncio pago ads mídia'],
    [/seo|google business|google maps|palavra-chave/, 'busca buscador google pesquisa posicionamento'],
    [/inteligencia artificial|\bia\b|chatbot|assistente virtual|agente de ia|modelo de linguagem|\brag\b/, 'ia inteligência artificial bot llm automação'],
    [/automacao|integracao|n8n|make/, 'automação integração fluxo processo'],
    [/design|ux|ui|brand|identidade visual|logotipo/, 'marca branding logo interface experiencia visual'],
    [/dados|analytics|dashboard|power bi|looker|relatorio|indicador/, 'métrica relatório analytics bi dados'],
    [/seguranca|pentest|firewall|vulnerabilidade|lgpd|soc/, 'cibersegurança proteção privacidade risco'],
    [/cloud|nuvem|aws|azure|servidor|infraestrutura/, 'cloud nuvem infraestrutura hospedagem'],
    [/suporte|help desk|service desk|manutencao|sustentacao/, 'ti suporte assistência manutenção serviço técnico'],
  ]
  for (const [regra, aliases] of regras) if (regra.test(t)) relacionados.push(aliases)
  return relacionados.join(' ')
}

const resultados = computed(() => {
  if (!buscando.value) return null
  return AREAS.map((area) => {
    const q = termo.value
    const porNome = normal(`${area.nome} ${(area.termos || []).join(' ')}`).includes(q)
    const achados = porNome
      ? area.itens
      : area.itens.filter((item) => normal(`${item} ${termosRelacionados(item)}`).includes(q))
    return { achados, porNome }
  })
})

const totalEncontrado = computed(() => resultados.value?.reduce((soma, resultado) => soma + resultado.achados.length, 0) || 0)
const areasEncontradas = computed(() => resultados.value?.filter((resultado) => resultado.achados.length).length || 0)
const nenhum = computed(() => buscando.value && totalEncontrado.value === 0)
const status = computed(() => {
  if (!buscando.value) return quantidadeSelecionada.value
    ? `${quantidadeSelecionada.value} ${quantidadeSelecionada.value === 1 ? 'serviço selecionado' : 'serviços selecionados'} para o orçamento.`
    : ''
  if (nenhum.value) return 'Nenhum serviço encontrado. Tente outro termo ou fale com a Ímã.'
  return `${totalEncontrado.value} ${totalEncontrado.value === 1 ? 'serviço encontrado' : 'serviços encontrados'} em ${areasEncontradas.value} ${areasEncontradas.value === 1 ? 'área' : 'áreas'}.`
})

function visivel(i) {
  return buscando.value ? resultados.value[i].achados.length > 0 : i === ativa.value
}

function itensVisiveis(i) {
  return buscando.value ? resultados.value[i].achados : AREAS[i].itens
}

function moverIndicador() {
  const frente = frentesRef.value[ativa.value]
  indicador.value = frente && ativa.value >= 0 ? { y: frente.offsetTop, h: frente.offsetHeight } : { y: 0, h: 0 }
}

async function escolher(i, focar = false, alternar = true) {
  ativa.value = alternar && i === ativa.value ? -1 : i
  animando.value = REDUZIR ? -1 : ativa.value
  await nextTick()
  moverIndicador()
  const frente = frentesRef.value[i]
  if (focar) frente?.focus()

  if (frente && frente.parentElement.scrollWidth > frente.parentElement.clientWidth) {
    frente.parentElement.scrollTo({ left: frente.offsetLeft - 16, behavior: REDUZIR ? 'auto' : 'smooth' })
  }
  if (ativa.value >= 0 && window.innerWidth <= 900 && !focar) {
    const painel = document.getElementById('painel-' + slug(AREAS[i].nome))
    const topo = painel?.getBoundingClientRect().top ?? 0
    if (topo > window.innerHeight * 0.6) {
      window.scrollTo({ top: topo + window.scrollY - 140, behavior: REDUZIR ? 'auto' : 'smooth' })
    }
  }
}

function teclado(e, i) {
  const ultimo = AREAS.length - 1
  const mapa = { ArrowDown: (i + 1) % AREAS.length, ArrowRight: (i + 1) % AREAS.length, ArrowUp: (i + ultimo) % AREAS.length, ArrowLeft: (i + ultimo) % AREAS.length, Home: 0, End: ultimo }
  if (!(e.key in mapa)) return
  e.preventDefault()
  escolher(mapa[e.key], true, false)
}

function alternarServico(item) {
  const atual = new Set(selecionados.value)
  if (atual.has(item)) atual.delete(item)
  else atual.add(item)
  selecionados.value = atual
}

function limparSelecao() {
  selecionados.value = new Set()
}

function linkOrcamento(area) {
  const escolha = [...selecionados.value]
  const areasEscolhidas = AREAS
    .filter((frente) => frente.itens.some((item) => selecionados.value.has(item)))
    .map((frente) => frente.nome)
  const servicos = escolha.slice(0, 12).map((item) => `• ${item}`).join('\n')
  const mensagem = [
    'Olá! Vim pelo site da Ímã e quero conversar sobre um orçamento.',
    `Área de interesse: ${areasEscolhidas.length ? areasEscolhidas.join(', ') : area.nome}.`,
    escolha.length ? `Serviços selecionados (${escolha.length}):\n${servicos}${escolha.length > 12 ? `\n... e mais ${escolha.length - 12}.` : ''}` : 'Ainda quero entender quais serviços fazem sentido para o meu projeto.',
  ].join('\n')
  return linkWhats(mensagem)
}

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
        <p>Marketing, criatividade e tecnologia em {{ AREAS.length }} frentes. Escolha uma para explorar ou pesquise pelo serviço.</p>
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
            placeholder="Procure um serviço, ex.: Reels, SEO, aplicativo"
            autocomplete="off"
            aria-describedby="busca-status"
          >
        </label>
        <p id="busca-status" class="busca-status" aria-live="polite">{{ status }}</p>
      </div>
    </div>

    <div class="catalogo" :class="{ buscando }">
      <nav class="frentes" aria-label="Frentes de serviço">
        <button
          v-for="(area, i) in AREAS"
          :id="'tab-' + slug(area.nome)"
          :key="area.nome"
          :ref="(el) => (frentesRef[i] = el)"
          class="frente"
          type="button"
          :aria-controls="'painel-' + slug(area.nome)"
          :aria-expanded="i === ativa ? 'true' : 'false'"
          :aria-label="`${area.nome}, ${area.itens.length} serviços`"
          :aria-current="i === ativa ? 'true' : undefined"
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
      </nav>

      <div class="paineis">
        <template v-for="(area, i) in AREAS" :key="area.nome">
          <article
            v-show="visivel(i)"
            :id="'painel-' + slug(area.nome)"
            class="painel"
            :class="{ entrando: animando === i && !buscando, 'por-nome': buscando && resultados[i].porNome }"
            :aria-labelledby="'tab-' + slug(area.nome)"
          >
            <div class="p-topo">
              <div class="p-titulo">
                <h3>{{ area.nome }}</h3>
                <p>{{ area.resumo }}</p>
              </div>
              <span class="p-numero" aria-hidden="true">{{ buscando ? itensVisiveis(i).length : area.itens.length }}</span>
            </div>
            <ul class="p-lista">
              <li
                v-for="(item, n) in itensVisiveis(i)"
                :key="item"
                :class="{ achado: buscando, selecionado: selecionados.has(item) }"
                :style="{ '--i': n }"
              >
                <label class="servico-opcao">
                  <input
                    type="checkbox"
                    :checked="selecionados.has(item)"
                    :aria-label="`Selecionar ${item} para o orçamento`"
                    @change="alternarServico(item)"
                  >
                  <span class="servico-marcador" aria-hidden="true"></span>
                  <span>{{ item }}</span>
                </label>
              </li>
            </ul>
            <div class="p-rodape">
              <p>
                <strong>{{ area.itens.length }} serviços</strong> nesta frente.
                {{ quantidadeSelecionada ? `${quantidadeSelecionada} selecionados para o orçamento.` : 'Selecione um ou combine vários para pedir uma proposta.' }}
              </p>
              <div class="p-acoes">
                <button v-if="quantidadeSelecionada" class="p-limpar" type="button" @click="limparSelecao">Limpar seleção</button>
                <a class="botao botao-polo" :href="linkOrcamento(area)" target="_blank" rel="noopener">Pedir orçamento</a>
              </div>
            </div>
          </article>
        </template>

        <div v-if="nenhum" class="busca-vazia" role="status">
          <p>Nenhum serviço com esse termo.</p>
          <span>Experimente uma palavra relacionada ou conte o que precisa no formulário.</span>
          <a class="botao botao-polo" href="#contato">Conversar sobre meu projeto</a>
        </div>
        <div v-if="ativa < 0 && !buscando" class="busca-vazia painel-recolhido">
          <p>Escolha uma frente para explorar os serviços.</p>
        </div>
      </div>
    </div>
  </section>
</template>
