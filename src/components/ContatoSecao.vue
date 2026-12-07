<script setup>
import { reactive, ref, computed } from 'vue'
import { AREAS } from '../dados/servicos.js'
import { CONTATO, linkWhats, linkInstagram, linkTelefone, linkEmail } from '../dados/contato.js'

const form = reactive({ nome: '', empresa: '', area: '', servico: '', descricao: '', orcamento: '', prazo: '' })
const areasServico = computed(() => AREAS.filter((area) => area.nome === form.area))
const erro = ref(false)
const tentou = ref(false)
const linkReserva = ref('')
const nomeRef = ref(null)
const empresaRef = ref(null)

function enviar() {
  tentou.value = true
  const nome = form.nome.trim()
  const empresa = form.empresa.trim()
  if (!nome || !empresa) {
    erro.value = true
    ;(nome ? empresaRef : nomeRef).value.focus()
    return
  }

  erro.value = false
  const linhas = [
    `Olá! Meu nome é ${nome}, da empresa ${empresa}.`,
    `Área de interesse: ${form.area || 'a definir'}.`,
    `Serviço desejado: ${form.servico || 'a definir'}.`,
  ]
  if (form.descricao.trim()) linhas.push(`Sobre o projeto: ${form.descricao.trim()}`)
  if (form.orcamento.trim()) linhas.push(`Orçamento estimado: ${form.orcamento.trim()}`)
  if (form.prazo.trim()) linhas.push(`Prazo desejado: ${form.prazo.trim()}`)
  const destino = linkWhats(linhas.join('\n'))
  const aberta = window.open(destino, '_blank')
  if (aberta) aberta.opener = null
  linkReserva.value = aberta ? '' : destino
}

function ajustarArea() {
  const area = AREAS.find((item) => item.nome === form.area)
  if (area && form.servico && !area.itens.includes(form.servico)) form.servico = ''
}

function limparErro() {
  if (form.nome.trim() && form.empresa.trim()) erro.value = false
}
</script>

<template>
  <section id="contato" class="contato" aria-labelledby="titulo-contato">
    <div class="contato-texto">
      <h2 id="titulo-contato">Vamos conversar sobre o seu projeto?</h2>
      <p>Conte o seu desafio e descubra como podemos ajudar com marketing, design, desenvolvimento ou tecnologia.</p>

      <ul class="canais">
        <li>
          <span class="c-icone">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" /></svg>
          </span>
          <span class="c-texto">
            <span class="c-rotulo">Telefone e WhatsApp</span>
            <a :href="linkTelefone">{{ CONTATO.telefone }}</a>
          </span>
        </li>
        <li>
          <span class="c-icone">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2" /><circle cx="17.5" cy="6.5" r="1.3" fill="currentColor" /></svg>
          </span>
          <span class="c-texto">
            <span class="c-rotulo">Instagram</span>
            <a :href="linkInstagram" target="_blank" rel="noopener">@{{ CONTATO.instagram }}</a>
          </span>
        </li>
        <li v-if="CONTATO.email">
          <span class="c-icone">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2" /><path d="M3 7l9 6 9-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" /></svg>
          </span>
          <span class="c-texto">
            <span class="c-rotulo">E-mail</span>
            <a :href="linkEmail">{{ CONTATO.email }}</a>
          </span>
        </li>
      </ul>
    </div>

    <form class="form" novalidate @submit.prevent="enviar">
      <label>
        <span>Seu nome</span>
        <input
          ref="nomeRef"
          v-model="form.nome"
          name="nome"
          type="text"
          maxlength="80"
          autocomplete="name"
          required
          @input="limparErro"
          :aria-invalid="tentou && !form.nome.trim() ? 'true' : 'false'"
          :aria-describedby="tentou && !form.nome.trim() ? 'form-erro' : undefined"
        >
      </label>
      <label>
        <span>Empresa</span>
        <input
          ref="empresaRef"
          v-model="form.empresa"
          name="empresa"
          type="text"
          maxlength="100"
          autocomplete="organization"
          required
          @input="limparErro"
          :aria-invalid="tentou && !form.empresa.trim() ? 'true' : 'false'"
          :aria-describedby="tentou && !form.empresa.trim() ? 'form-erro' : undefined"
        >
      </label>
      <label>
        <span>Área de interesse</span>
        <select v-model="form.area" name="area" @change="ajustarArea">
          <option value="">Ainda estou definindo</option>
          <option v-for="area in AREAS" :key="area.nome" :value="area.nome">{{ area.nome }}</option>
        </select>
      </label>
      <label>
        <span>Serviço desejado</span>
        <select v-model="form.servico" name="servico" :disabled="!form.area">
          <option value="">{{ form.area ? 'Ainda estou definindo' : 'Selecione uma área acima para ver os serviços' }}</option>
          <optgroup v-for="area in areasServico" :key="area.nome" :label="area.nome">
            <option v-for="servico in area.itens" :key="`${area.nome}-${servico}`" :value="servico">{{ servico }}</option>
          </optgroup>
        </select>
      </label>
      <label class="form-largo">
        <span>Conte um pouco sobre o projeto</span>
        <textarea v-model="form.descricao" name="descricao" rows="4" maxlength="1200" placeholder="O que você quer resolver ou construir?"></textarea>
      </label>
      <div class="form-dupla form-largo">
        <label>
          <span>Orçamento estimado <small>(opcional)</small></span>
          <input v-model="form.orcamento" name="orcamento" type="text" maxlength="80" placeholder="Se já tiver uma faixa em mente">
        </label>
        <label>
          <span>Prazo desejado <small>(opcional)</small></span>
          <input v-model="form.prazo" name="prazo" type="text" maxlength="80" placeholder="Ex.: próximo trimestre">
        </label>
      </div>
      <p v-if="erro" id="form-erro" class="form-erro" role="alert">Preencha seu nome e o nome da empresa para continuar.</p>
      <button class="botao botao-polo form-largo" type="submit">Enviar pedido pelo WhatsApp</button>
      <p class="form-privacidade form-largo">O formulário prepara uma mensagem para abrir no WhatsApp da Ímã. Seus dados não são enviados antes de você abrir a conversa.</p>
      <p v-if="linkReserva" class="form-link form-largo">
        Se o WhatsApp não abriu, <a :href="linkReserva" target="_blank" rel="noopener">toque aqui para abrir a conversa</a>.
      </p>
    </form>
  </section>
</template>
