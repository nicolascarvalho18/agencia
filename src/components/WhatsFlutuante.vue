<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { linkWhats } from '../dados/contato.js'

const visivel = ref(false)
const link = linkWhats()

function atualizar() {
  const hero = document.getElementById('inicio')
  const passou = window.scrollY > (hero ? hero.offsetHeight * 0.7 : 300)
  const temBotaoProprio = ['contato', 'diagnostico', 'processo']
    .map((id) => document.getElementById(id))
    .filter(Boolean)
    .some((el) => {
      const r = el.getBoundingClientRect()
      return r.top < window.innerHeight * 0.75 && r.bottom > window.innerHeight * 0.25
    })
  visivel.value = passou && !temBotaoProprio
}

onMounted(() => {
  atualizar()
  window.addEventListener('scroll', atualizar, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', atualizar))
</script>

<template>
  <a
    class="whats-flutuante"
    :class="{ visivel }"
    :href="link"
    target="_blank"
    rel="noopener"
    aria-label="Conversar no WhatsApp"
  >
    <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" /></svg>
    <span>Fale com a Ímã</span>
  </a>
</template>
