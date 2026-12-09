<script setup>
import LogoIma from './LogoIma.vue'
import { CONTATO, linkInstagram, linkTelefone, linkEmail } from '../dados/contato.js'
import { AREAS } from '../dados/servicos.js'

const ano = new Date().getFullYear()
</script>

<template>
  <footer class="rodape">
    <div class="rodape-corpo">
      <div class="rodape-identidade">
        <a class="rodape-marca" href="#inicio" aria-label="Ímã, voltar ao início"><LogoIma /><span>Ímã.</span></a>
        <p>Marketing, design e tecnologia.<br>Soluções completas para o seu negócio.</p>
        <div class="rodape-redes">
          <a class="r-icone" :href="linkInstagram" target="_blank" rel="noopener" aria-label="Instagram da Ímã">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2" /><circle cx="17.5" cy="6.5" r="1.3" fill="currentColor" /></svg>
          </a>
          <a v-if="CONTATO.email" class="r-icone" :href="linkEmail" aria-label="E-mail da Ímã">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2" /><path d="M3 7l9 6 9-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" /></svg>
          </a>
          <a class="r-icone" :href="linkTelefone" aria-label="Ligar para a Ímã">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1-2-2z" /></svg>
          </a>
        </div>
      </div>
      <nav class="rodape-coluna" aria-label="Explorar"><h2>Explorar</h2><a href="#inicio">Início</a><a href="#servicos">Serviços</a><a href="/servicos/">Catálogo completo de serviços</a><a href="#solucoes">Soluções</a><a href="#sobre">Sobre</a><a href="#processo">Processo</a></nav>
      <nav class="rodape-coluna" aria-label="Soluções"><h2>Soluções</h2><a v-for="area in AREAS" :key="area.nome" href="#servicos">{{ area.nome }}</a></nav>
      <nav class="rodape-coluna" aria-label="Serviços por região"><h2>Atendimento</h2><a href="/marketing-digital-baixada-santista/">Marketing digital na Baixada Santista</a><a href="/social-media-santos/">Social media em Santos</a><a href="/gestao-trafego-pago-santos/">Gestão de tráfego pago em Santos</a><a href="/seo-local-santos/">SEO local em Santos</a><a href="/branding-e-design-santos/">Branding e design em Santos</a><a href="/criacao-de-sites-santos/">Criação de sites em Santos</a><a href="/desenvolvimento-de-software-santos/">Desenvolvimento de software em Santos</a><a href="/automacao-whatsapp-empresas/">Automação de WhatsApp para empresas</a><a href="/inteligencia-artificial-sao-paulo/">Inteligência artificial em São Paulo</a><a href="/suporte-tecnico-infraestrutura-baixada-santista/">Tecnologia e suporte na Baixada Santista</a></nav>
      <div class="rodape-coluna"><h2>Contato</h2><a :href="linkTelefone">{{ CONTATO.telefone }}</a><a :href="linkEmail">{{ CONTATO.email }}</a><span>Baixada Santista / SP</span></div>
    </div>
    <div class="rodape-base">
      <small>© {{ ano }} Ímã. Todos os direitos reservados.</small>
      <a class="r-topo" href="#inicio" aria-label="Voltar ao topo">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </a>
    </div>
  </footer>
</template>
