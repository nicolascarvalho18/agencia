<script setup>
import { reactive, ref } from 'vue'
import { AREAS } from '../dados/servicos.js'
import { CONTATO, linkWhats, linkInstagram, linkTelefone, linkEmail } from '../dados/contato.js'

const opcoes = [
  'Quero a análise gratuita',
  'Ainda não sei, quero um diagnóstico',
  'Pacote Presença',
  'Pacote Crescimento',
  'Pacote Escala',
  ...AREAS.map((a) => a.nome),
  'Outro serviço'
]

const form = reactive({ nome: '', negocio: '', servico: opcoes[0] })
const erro = ref(false)
const tentou = ref(false)
const linkReserva = ref('')
const nomeRef = ref(null)
const negocioRef = ref(null)

function enviar() {
  tentou.value = true
  const nome = form.nome.trim()
  const negocio = form.negocio.trim()
  if (!nome || !negocio) {
    erro.value = true
    ;(nome ? negocioRef : nomeRef).value.focus()
    return
  }
  erro.value = false
  const destino = linkWhats(
    'Olá! Meu nome é ' + nome + ', do negócio ' + negocio + '.\n' +
    'Tenho interesse em: ' + form.servico + '.'
  )
  const aberta = window.open(destino, '_blank')
  if (aberta) aberta.opener = null
  linkReserva.value = aberta ? '' : destino
}
</script>

<template>
  <section id="contato" class="contato" aria-labelledby="titulo-contato">
    <div class="contato-texto">
      <h2 id="titulo-contato">Vamos atrair seus próximos clientes?</h2>
      <p>Conte um pouco sobre o seu negócio e receba a análise gratuita. A mensagem abre direto no WhatsApp da Ímã.</p>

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
          :aria-invalid="tentou && !form.nome.trim() ? 'true' : 'false'"
        >
      </label>
      <label>
        <span>Nome do negócio</span>
        <input
          ref="negocioRef"
          v-model="form.negocio"
          name="negocio"
          type="text"
          maxlength="100"
          autocomplete="organization"
          required
          :aria-invalid="tentou && !form.negocio.trim() ? 'true' : 'false'"
        >
      </label>
      <label>
        <span>O que você precisa?</span>
        <select v-model="form.servico" name="servico">
          <option v-for="o in opcoes" :key="o">{{ o }}</option>
        </select>
      </label>
      <p v-if="erro" class="form-erro" role="alert">Preencha seu nome e o nome do negócio para continuar.</p>
      <button class="botao botao-polo" type="submit">Quero minha análise gratuita</button>
      <p class="form-privacidade">Seus dados são usados só para responder o seu contato.</p>
      <p v-if="linkReserva" class="form-link">
        Se o WhatsApp não abriu, <a :href="linkReserva" target="_blank" rel="noopener">toque aqui para abrir a conversa</a>.
      </p>
    </form>
  </section>
</template>
