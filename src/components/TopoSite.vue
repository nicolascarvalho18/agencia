<script setup>
import { ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import LogoIma from './LogoIma.vue'

const links = [
  { href: '#servicos', texto: 'Serviços' },
  { href: '#pacotes', texto: 'Pacotes' },
  { href: '#diagnostico', texto: 'Diagnóstico' },
  { href: '#processo', texto: 'Como funciona' },
  { href: '#perguntas', texto: 'Dúvidas' },
  { href: '#contato', texto: 'Contato' }
]

const rolado = ref(false)
const escondido = ref(false)
const menuAberto = ref(false)
const menuRef = ref(null)
const botaoRef = ref(null)
let ultimoY = 0

function aoRolar() {
  const y = window.scrollY
  const hero = document.getElementById('inicio')
  const passouHero = hero ? y > hero.offsetHeight * 0.6 : y > 400
  rolado.value = y > 40
  if (passouHero && y > ultimoY + 2) escondido.value = true
  if (y < ultimoY - 2 || !passouHero) escondido.value = false
  ultimoY = y
}

function aoTeclar(e) {
  if (e.key === 'Escape' && menuAberto.value) {
    menuAberto.value = false
    botaoRef.value?.focus()
  }
}

function aoRedimensionar() {
  if (window.innerWidth > 1080) menuAberto.value = false
}

watch(menuAberto, async (aberto) => {
  document.body.classList.toggle('menu-aberto', aberto)
  if (aberto) {
    await nextTick()
    menuRef.value?.querySelector('a')?.focus({ preventScroll: true })
  }
})

onMounted(() => {
  ultimoY = window.scrollY
  aoRolar()
  window.addEventListener('scroll', aoRolar, { passive: true })
  window.addEventListener('resize', aoRedimensionar)
  document.addEventListener('keydown', aoTeclar)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', aoRolar)
  window.removeEventListener('resize', aoRedimensionar)
  document.removeEventListener('keydown', aoTeclar)
})
</script>

<template>
  <div class="topo-wrap" :class="{ rolado, escondido: escondido && !menuAberto }">
    <header class="topo">
      <a class="marca" href="#inicio" aria-label="Ímã, voltar ao início">
        <LogoIma class="marca-icone" />
        <span>Ímã</span>
      </a>
      <nav class="menu" aria-label="Principal">
        <a v-for="l in links" :key="l.href" :href="l.href">{{ l.texto }}</a>
      </nav>
      <a class="botao botao-pequeno" href="#contato">Análise grátis</a>
      <button
        ref="botaoRef"
        class="menu-botao"
        type="button"
        aria-controls="menu-movel"
        :aria-expanded="menuAberto ? 'true' : 'false'"
        :aria-label="menuAberto ? 'Fechar menu' : 'Abrir menu'"
        @click="menuAberto = !menuAberto"
      >
        <span></span><span></span>
      </button>
    </header>
  </div>

  <div v-show="menuAberto" id="menu-movel" ref="menuRef" class="menu-movel">
    <nav aria-label="Menu">
      <a
        v-for="(l, i) in links"
        :key="l.href"
        :href="l.href"
        :style="{ '--i': i }"
        @click="menuAberto = false"
      >{{ l.texto }}</a>
    </nav>
  </div>
</template>
