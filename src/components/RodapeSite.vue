<script setup>
import LogoIma from './LogoIma.vue'
import { CONTATO, linkInstagram, linkTelefone, linkEmail } from '../dados/contato.js'

const ano = new Date().getFullYear()
</script>

<template>
  <footer class="rodape">
    <div class="rodape-corpo">
      <a class="rodape-marca" href="#inicio" aria-label="Ímã, voltar ao início">
        <LogoIma />
        <span>Ímã</span>
      </a>
      <div class="rodape-redes">
        <a class="r-icone" :href="linkInstagram" target="_blank" rel="noopener" aria-label="Instagram da Ímã">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2" /><circle cx="17.5" cy="6.5" r="1.3" fill="currentColor" /></svg>
        </a>
        <a v-if="CONTATO.email" class="r-icone" :href="linkEmail" aria-label="E-mail da Ímã">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2" /><path d="M3 7l9 6 9-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" /></svg>
        </a>
        <a class="r-icone" :href="linkTelefone" aria-label="Ligar para a Ímã">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" /></svg>
        </a>
      </div>
    </div>
    <div class="rodape-base">
      <small>© {{ ano }} Ímã</small>
      <a class="r-topo" href="#inicio" aria-label="Voltar ao topo">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </a>
    </div>
  </footer>
</template>
