<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { AREAS } from '../dados/servicos.js'

defineProps({ part: { type: String, default: 'all' } })

const processoRef = ref(null)
const processoVisivel = ref(false)
const processoAnimacaoAtiva = ref(false)
let processoObserver

onMounted(() => {
  if (!processoRef.value || !('IntersectionObserver' in window)) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  processoAnimacaoAtiva.value = true
  processoObserver = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      processoVisivel.value = true
      processoObserver?.disconnect()
    }
  }, { threshold: 0.12 })
  processoObserver.observe(processoRef.value)
})

onBeforeUnmount(() => processoObserver?.disconnect())

const segmentos = [
  { nome: 'Comércio', d: 'M3 5h18l-2 7H5L3 5Zm2 7v8h14v-8M9 20v-5h6v5' },
  { nome: 'Saúde', d: 'M12 21s-8-4.5-8-11a4 4 0 0 1 8-2 4 4 0 0 1 8 2c0 6.5-8 11-8 11Zm-4-9h8m-4-4v8' },
  { nome: 'Educação', d: 'm2 9 10-5 10 5-10 5L2 9Zm4 3v5c4 3 8 3 12 0v-5m4-3v7' },
  { nome: 'Indústria', d: 'M3 21V9l6 4V9l6 4V5l6 3v13H3Zm4-3h2m3 0h2m3 0h2' },
  { nome: 'Serviços', d: 'M4 7h16M4 12h16M4 17h10M7 4v3m10-3v3' },
  { nome: 'Tecnologia', d: 'M12 3 21 8v8l-9 5-9-5V8l9-5Zm0 5v8m-4-6 4 2 4-2' }
]

const imagens = ['growth', 'creative', 'development', 'intelligence', 'technology']
const etapas = [
  { numero: '01', nome: 'Descoberta', texto: 'Entendemos o negócio, o público e os objetivos.', icone: 'search' },
  { numero: '02', nome: 'Estratégia', texto: 'Definimos prioridades, planejamos e mapeamos a solução.', icone: 'target' },
  { numero: '03', nome: 'Criação', texto: 'Desenvolvemos conceitos, interfaces e experiências.', icone: 'brush' },
  { numero: '04', nome: 'Desenvolvimento', texto: 'Transformamos ideias em uma solução funcional.', icone: 'code' },
  { numero: '05', nome: 'Entrega', texto: 'Testamos, ajustamos e disponibilizamos a solução.', icone: 'rocket' },
  { numero: '06', nome: 'Evolução', texto: 'Acompanhamos, otimizamos e ampliamos os resultados conforme o escopo contratado.', icone: 'chart' }
]

const diferenciais = [
  { numero: String(AREAS.reduce((total, area) => total + area.itens.length, 0)).padStart(3, '0'), titulo: 'Serviços', legenda: 'em cinco frentes' },
  { numero: '05', titulo: 'Áreas', legenda: 'de atuação integrada' },
  { numero: '01', titulo: 'Parceria', legenda: 'do início à evolução' }
]

</script>

<template>
  <section v-if="part === 'all' || part === 'top'" class="segmentos" aria-label="Setores que podem se beneficiar das soluções da Ímã">
    <p>Soluções para empresas de diferentes segmentos</p>
    <ul>
      <li v-for="item in segmentos" :key="item.nome">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="item.d" /></svg>
        <span>{{ item.nome }}</span>
      </li>
    </ul>
  </section>

  <section v-if="part === 'all' || part === 'top'" id="solucoes" class="solucoes-novas" aria-labelledby="solucoes-titulo">
    <div class="solucoes-cabeca">
      <p class="eyebrow"><i></i> O que fazemos</p>
      <h2 id="solucoes-titulo">Soluções completas para o seu negócio.</h2>
      <p>Do posicionamento de marca ao desenvolvimento de sistemas. Tudo em um só lugar.</p>
      <a href="#servicos" class="texto-link">Ver todos os serviços <span aria-hidden="true">⟶</span></a>
    </div>
    <div class="solucoes-mosaico">
      <a v-for="(area, i) in AREAS" :key="area.nome" href="#servicos" class="solucao-card" :class="`arte-${imagens[i]}`">
        <span class="arte-grafica" aria-hidden="true"><i></i><b></b><em></em></span>
        <span class="solucao-titulo">{{ area.nome }}</span>
        <span class="solucao-seta" aria-hidden="true">↗</span>
      </a>
    </div>
  </section>

  <section v-if="part === 'all' || part === 'middle' || part === 'proof'" class="diferenciais-novos" aria-labelledby="diferenciais-titulo">
    <div class="diferenciais-composicao" aria-hidden="true">
      <div class="placa-ima"><span>U</span><b>ímã.</b><i></i></div>
      <div class="plano-vermelho"></div>
      <div class="marca-grade"></div>
    </div>
    <div class="diferenciais-texto">
      <p class="eyebrow"><i></i> Por que a Ímã?</p>
      <h2 id="diferenciais-titulo">Resultado com estratégia, criatividade e tecnologia.</h2>
      <p>Unimos marketing, design e desenvolvimento para criar soluções que resolvem desafios reais e evoluem junto com o seu negócio.</p>
      <div class="indicadores">
        <div v-for="item in diferenciais" :key="item.titulo"><strong>{{ item.numero }}</strong><span>{{ item.titulo }}<small>{{ item.legenda }}</small></span></div>
      </div>
    </div>
  </section>

  <section v-if="part === 'all' || part === 'middle' || part === 'institutional'" id="sobre" class="sobre-novo" aria-labelledby="sobre-titulo">
    <div>
      <p class="eyebrow"><i></i> Sobre a Ímã</p>
      <h2 id="sobre-titulo">Estratégia, criatividade e tecnologia no mesmo lugar.</h2>
    </div>
    <div class="sobre-corpo">
      <p>A Ímã é uma agência multidisciplinar que conecta marcas, pessoas e tecnologia. Atuamos de forma estratégica, criativa e colaborativa, desenhando e construindo soluções para cada desafio.</p>
      <div class="principios">
        <article><b>Missão</b><span>Transformar ideias em soluções reais.</span></article>
        <article><b>Visão</b><span>Ser referência em soluções digitais na Baixada Santista.</span></article>
        <article><b>Valores</b><span>Ética, criatividade, qualidade e parceria.</span></article>
      </div>
    </div>
  </section>

  <section v-if="part === 'all' || part === 'middle' || part === 'institutional'" id="processo" ref="processoRef" class="processo-novo" :class="{ 'processo-visivel': processoVisivel }" :data-animando="processoAnimacaoAtiva || undefined" aria-labelledby="processo-titulo">
    <div class="processo-layout">
      <div class="processo-intro">
        <p class="eyebrow"><i></i> Nosso processo</p>
        <h2 id="processo-titulo"><span>Como</span><span>trabalhamos.</span></h2>
        <p class="processo-descricao">Metodologia clara, colaborativa e focada em resultado. Do entendimento do desafio à evolução contínua da sua solução.</p>
        <p class="processo-nota">As etapas são adaptadas às necessidades e ao escopo de cada projeto.</p>
      </div>
      <ol class="processo-lista" aria-label="Etapas do processo de trabalho da Ímã">
        <li v-for="etapa in etapas" :key="etapa.numero" class="processo-etapa">
          <span class="processo-marcador" aria-hidden="true"></span>
          <article class="processo-card">
            <span class="processo-numero" aria-hidden="true">{{ etapa.numero }}</span>
            <div class="processo-conteudo">
              <h3>{{ etapa.nome }}</h3>
              <p>{{ etapa.texto }}</p>
            </div>
            <span class="processo-icone" aria-hidden="true">
              <svg v-if="etapa.icone === 'search'" viewBox="0 0 32 32"><circle cx="13.5" cy="13.5" r="8.5"/><path d="m20 20 7 7"/></svg>
              <svg v-else-if="etapa.icone === 'target'" viewBox="0 0 32 32"><circle cx="14" cy="18" r="9"/><circle cx="14" cy="18" r="4"/><path d="m14 18 12-12m-5 0h5v5m-7 2 3 3"/></svg>
              <svg v-else-if="etapa.icone === 'brush'" viewBox="0 0 32 32"><path d="m18 6 8 8-12 12-8-8L18 6Z"/><path d="m16 8 8 8M6 18c-3 1-4 4-3 8 2-2 5-1 7-3"/></svg>
              <svg v-else-if="etapa.icone === 'code'" viewBox="0 0 32 32"><path d="m11 8-8 8 8 8m10-16 8 8-8 8m-3-19-4 22"/></svg>
              <svg v-else-if="etapa.icone === 'rocket'" viewBox="0 0 32 32"><path d="M18 6c4-3 8-3 8-3s0 4-3 8l-9 9-6-6 10-8Z"/><path d="m8 14-4 1-2 6 8-2m7 2-1 4-6 2 2-8m7-11h.01"/><circle cx="20" cy="11" r="2"/></svg>
              <svg v-else viewBox="0 0 32 32"><path d="M4 27h25M7 24v-7h5v7m4 0V11h5v13m4 0V5h5v19"/></svg>
            </span>
          </article>
        </li>
      </ol>
    </div>
  </section>

  <section v-if="part === 'all' || part === 'cta'" class="cta-novo" aria-labelledby="cta-titulo">
    <div><p class="eyebrow"><i></i> Vamos construir juntos?</p><h2 id="cta-titulo">Seu próximo projeto começa aqui.</h2></div>
    <a href="#contato" class="botao botao-branco">Vamos conversar <span aria-hidden="true">↗</span></a>
  </section>
</template>

<style scoped>
.segmentos,.solucoes-novas,.sobre-novo,.processo-novo{max-width:1440px;margin:auto;padding-inline:clamp(22px,5.3vw,86px)}
.segmentos{padding-block:30px 28px;background:#fff;max-width:none;border-bottom:1px solid #e5e7ed;text-align:center}
.segmentos>p{font-size:.85rem;font-weight:600;margin-bottom:18px;color:#11163d}
.segmentos ul{list-style:none;display:flex;justify-content:space-between;gap:18px;max-width:1260px;margin:auto;padding:0}
.segmentos li{display:flex;align-items:center;justify-content:center;gap:9px;min-width:0;font-size:.9rem;font-weight:600;color:#11163d}
.segmentos svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.solucoes-novas{display:grid;grid-template-columns:minmax(300px,.9fr) minmax(0,1.7fr);gap:clamp(48px,5.5vw,84px);padding-block:clamp(72px,9vw,130px)}
.solucoes-cabeca{min-width:0}
.eyebrow{display:flex;align-items:center;gap:10px;text-transform:uppercase;letter-spacing:.09em;font-size:.73rem;font-weight:700;margin-bottom:18px}
.eyebrow i{display:block;width:5px;height:15px;background:#f0392d;transform:skew(-15deg)}
.solucoes-cabeca h2,.sobre-novo h2,.processo-intro h2{font-size:clamp(2.5rem,5.1vw,4.5rem);line-height:.99;letter-spacing:-.035em;text-transform:uppercase;color:#11163d}
.solucoes-cabeca h2{max-width:8ch;font-size:clamp(2.45rem,3.8vw,3.5rem);overflow-wrap:normal;word-break:normal}
.solucoes-cabeca>p:not(.eyebrow){margin-top:22px;max-width:34ch;font-size:1rem}
.texto-link{display:inline-flex;gap:10px;align-items:center;margin-top:30px;font-weight:700;text-underline-offset:5px}
.solucoes-mosaico{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:minmax(155px,1fr);gap:10px}
.solucao-card{position:relative;isolation:isolate;display:flex;align-items:flex-end;overflow:hidden;min-height:170px;padding:20px;border-radius:10px;color:#fff;text-decoration:none;background:#11163d}
.solucao-card:last-child{grid-column:span 2;min-height:125px}
.solucao-card::before{content:"";position:absolute;inset:0;z-index:-2;background:radial-gradient(ellipse at 75% 30%,rgba(42,99,255,.88),transparent 39%),linear-gradient(135deg,#1726a7,#080d2f 72%);transition:transform .5s}
.solucao-card:hover::before{transform:scale(1.06)}
.arte-grafica{position:absolute;inset:0;z-index:-1;overflow:hidden;opacity:.9}
.arte-grafica i,.arte-grafica b,.arte-grafica em{position:absolute;display:block}
.arte-grafica i{width:54%;height:180%;left:43%;top:-38%;transform:rotate(34deg);border:1px solid rgba(255,255,255,.42);background:linear-gradient(130deg,#fb3a30 0 15%,#1428b6 16% 40%,transparent 41%);clip-path:polygon(30% 0,100% 0,68% 100%,0 100%)}
.arte-grafica b{width:38%;height:120%;right:-4%;top:-16%;transform:rotate(34deg);background:linear-gradient(115deg,#eef2ff,#727fa7 46%,#12183a 80%);clip-path:polygon(0 0,100% 0,75% 100%,0 100%);opacity:.8}
.arte-grafica em{inset:15% 5% 15% 38%;background:repeating-radial-gradient(ellipse at 80% 55%,transparent 0 12px,rgba(255,255,255,.13) 13px 14px);opacity:.7}
.arte-creative::before{background:linear-gradient(125deg,#080b24,#222b58)}.arte-creative .arte-grafica i{background:linear-gradient(145deg,#ff4034 0 20%,#951e35 21% 42%,#101735 43%);width:47%;left:49%}
.arte-development .arte-grafica i{background:linear-gradient(145deg,#e9edf7,#3f4d78 38%,#101735 58%);border:0}
.arte-intelligence .arte-grafica em{inset:0;background:radial-gradient(circle at 66% 50%,#8bc8ff 1px,transparent 2px);background-size:8px 8px;mask-image:radial-gradient(ellipse,#000,transparent 65%)}
.arte-technology::before{background:linear-gradient(90deg,#101a76,#070b25)}.arte-technology .arte-grafica i{width:75%;left:30%;top:35%;height:95%;background:repeating-linear-gradient(90deg,#223586 0 22px,#10162e 22px 28px);transform:none;clip-path:none;opacity:.55}
.solucao-titulo{max-width:18ch;font-size:clamp(1.1rem,2vw,1.5rem);line-height:1.05;font-weight:700;letter-spacing:-.02em}
.solucao-seta{display:grid;place-items:center;margin-left:auto;width:34px;height:34px;border:1px solid #ffffff9c;border-radius:50%;font-size:1.15rem}
.diferenciais-novos{display:grid;grid-template-columns:1fr 1fr;min-height:460px;background:#11163d;color:#fff;overflow:hidden}
.diferenciais-composicao{position:relative;min-width:0;min-height:420px;overflow:hidden;background:radial-gradient(ellipse at 56% 42%,#233dc4,#101b71 52%,#080d31)}
.placa-ima{position:absolute;left:18%;top:17%;width:54%;height:63%;display:flex;align-items:center;justify-content:center;gap:14px;border:8px solid #101831;background:linear-gradient(145deg,#1b33c9,#080d33);box-shadow:18px 18px 0 #080c27,0 18px 44px #050923;color:#fff;font-size:clamp(2rem,5vw,4rem);font-weight:800;transform:perspective(800px) rotateY(-10deg) rotateX(3deg)}
.placa-ima span{font-size:1.3em;color:#ff3c32}.placa-ima i{position:absolute;inset:10px;border:1px solid #ffffff28}
.plano-vermelho{position:absolute;bottom:-22px;left:0;width:45%;height:80px;background:#f0392d;transform:skewY(15deg)}
.marca-grade{position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent 0 39px,#ffffff08 40px),repeating-linear-gradient(90deg,transparent 0 39px,#ffffff08 40px);mask-image:linear-gradient(90deg,#000,transparent)}
.diferenciais-texto{align-self:center;min-width:0;max-width:680px;padding:clamp(38px,7vw,100px)}
.diferenciais-texto h2{font-size:clamp(2.5rem,5vw,4.6rem);line-height:.98;text-transform:uppercase;letter-spacing:-.035em}
.diferenciais-texto>p:not(.eyebrow){max-width:48ch;margin-top:22px;color:#d9def4}
.indicadores{display:flex;margin-top:36px;border-top:1px solid #ffffff4a;padding-top:20px;gap:0}
.indicadores>div{display:flex;align-items:center;gap:12px;padding-inline:18px;border-right:1px solid #ffffff4a}.indicadores>div:first-child{padding-left:0}.indicadores>div:last-child{border:0}
.indicadores strong{font-size:clamp(1.5rem,3vw,2.2rem);font-family:var(--f-titulo);color:#fff}.indicadores span{font-size:.78rem;font-weight:700}.indicadores small{display:block;font-size:.64rem;font-weight:400;color:#c7cbe0}
.sobre-novo{display:grid;grid-template-columns:1fr 1fr;gap:50px;padding-block:clamp(70px,9vw,120px)}
.sobre-novo h2{max-width:10ch}.sobre-corpo>p{font-size:1.1rem;max-width:54ch;margin-top:30px}
.principios{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:28px}
.principios article{display:flex;flex-direction:column;gap:10px;min-height:124px;padding:16px;border:1px solid #dce0e8;border-radius:8px;background:#fff}
.principios b{font-size:.85rem}.principios span{font-size:.78rem;line-height:1.35}
.processo-novo{position:relative;isolation:isolate;max-width:none;background:#f5f6fa;padding:clamp(78px,8vw,116px) clamp(22px,5.3vw,76px);overflow:clip}
.processo-novo::before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse at 77% 44%,#e8edff 0,transparent 48%),linear-gradient(135deg,#fff 0%,#f5f6fa 78%)}
.processo-layout{width:min(100%,1440px);margin:auto;display:grid;grid-template-columns:minmax(0,.75fr) minmax(0,1.25fr);gap:clamp(38px,5.2vw,76px);align-items:start}
.processo-intro{position:relative;min-width:0;padding:12px 0 24px}
.processo-intro .eyebrow{margin-bottom:30px;color:#11163d;font-size:.8rem;letter-spacing:.08em}
.processo-intro .eyebrow i{width:12px;height:34px;border-radius:2px;transform:skew(-22deg)}
.processo-intro h2{display:flex;flex-direction:column;max-width:100%;font-family:"Anton","Arial Narrow",var(--f-titulo);font-size:clamp(3rem,4.7vw,4.55rem);font-weight:850;line-height:.91;letter-spacing:-.045em;text-transform:uppercase;color:#11163d;overflow-wrap:normal;word-break:normal}
.processo-intro h2 span{display:block;max-width:100%}
.processo-descricao{max-width:34ch;margin-top:26px;font-size:clamp(1.05rem,1.6vw,1.3rem);line-height:1.42;color:#11163d}
.processo-nota{max-width:34ch;margin-top:24px;padding-left:14px;border-left:2px solid #1c30c5;color:#555d7a;font-size:.88rem;line-height:1.5}
.processo-lista{position:relative;display:grid;gap:14px;min-width:0;list-style:none;padding:0;margin:0}
.processo-lista::before{content:"";position:absolute;z-index:0;left:12px;top:50px;bottom:50px;width:2px;background:linear-gradient(#1c30c5 0 28%,#f0392d 28% 40%,#1c30c5 40% 70%,#f0392d 70% 83%,#1c30c5 83%);transform:scaleY(1);transform-origin:top;transition:transform .7s cubic-bezier(.2,.75,.25,1)}
.processo-etapa{position:relative;z-index:1;display:grid;grid-template-columns:26px minmax(0,1fr);gap:14px;align-items:center;min-width:0}
.processo-marcador{position:relative;z-index:2;justify-self:center;width:18px;height:18px;border:3px solid #1c30c5;border-radius:50%;background:#fff;box-shadow:0 0 0 4px #f5f6fa}
.processo-etapa:nth-child(even) .processo-marcador{border-color:#f0392d}
.processo-card{display:grid;grid-template-columns:minmax(92px,132px) minmax(0,1fr) 68px;align-items:center;gap:clamp(12px,1.5vw,22px);min-width:0;min-height:108px;padding:10px 14px 10px 10px;border:1px solid #e2e5ef;border-radius:20px;background:rgba(255,255,255,.94);box-shadow:0 8px 20px rgba(20,43,135,.09),0 1px 0 #fff inset;transition:transform .28s ease,box-shadow .28s ease,border-color .28s ease}
.processo-card:hover{transform:translateY(-4px);border-color:#c6d0f7;box-shadow:0 14px 28px rgba(20,43,135,.14),0 1px 0 #fff inset}
.processo-numero{align-self:stretch;display:flex;align-items:center;justify-content:center;min-height:86px;margin:-10px 0 -10px -10px;clip-path:polygon(0 0,100% 0,86% 100%,0 100%);border-radius:18px 2px 14px 18px;background:linear-gradient(135deg,#3568f5 0%,#1c30c5 55%,#11163d 100%);color:#fff;font-family:"Anton","Arial Narrow",var(--f-titulo);font-size:clamp(2rem,3vw,3rem);font-weight:800;line-height:1}
.processo-conteudo{min-width:0}
.processo-conteudo h3{font-size:clamp(1.2rem,2vw,1.85rem);line-height:1.08;letter-spacing:-.025em;color:#11163d;overflow-wrap:anywhere}
.processo-conteudo p{margin-top:4px;color:#202747;font-size:clamp(.88rem,1.2vw,1.05rem);line-height:1.35;overflow-wrap:anywhere}
.processo-icone{display:grid;place-items:center;width:64px;height:64px;justify-self:end;border-radius:19px;background:#edf1fc;color:#1c30c5;transition:transform .28s ease,background-color .28s ease}
.processo-icone svg{width:34px;height:34px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.processo-card:hover .processo-icone{transform:rotate(-5deg) scale(1.06);background:#e3eaff}
.processo-novo[data-animando="true"] .processo-etapa{opacity:0;transform:translateY(14px);transition:opacity .55s ease,transform .55s cubic-bezier(.2,.75,.25,1)}
.processo-novo[data-animando="true"].processo-visivel .processo-etapa{opacity:1;transform:none}
.processo-novo[data-animando="true"] .processo-etapa:nth-child(2){transition-delay:.08s}
.processo-novo[data-animando="true"] .processo-etapa:nth-child(3){transition-delay:.16s}
.processo-novo[data-animando="true"] .processo-etapa:nth-child(4){transition-delay:.24s}
.processo-novo[data-animando="true"] .processo-etapa:nth-child(5){transition-delay:.32s}
.processo-novo[data-animando="true"] .processo-etapa:nth-child(6){transition-delay:.4s}
@media(min-width:1201px){.processo-intro h2{width:116%;font-size:clamp(3rem,4.35vw,3.9rem);transform:scaleX(.86);transform-origin:left top}}
.cta-novo{display:flex;align-items:center;justify-content:space-between;gap:24px;max-width:1280px;margin:clamp(40px,7vw,90px) auto;padding:clamp(28px,5vw,64px);background:#f0392d;color:#fff;border-radius:12px}
.cta-novo h2{font-size:clamp(2rem,4.4vw,3.5rem);line-height:.98;text-transform:uppercase;max-width:18ch}
.cta-novo .eyebrow{margin-bottom:12px}.cta-novo .eyebrow i{background:#fff}
.botao-branco{display:inline-flex;align-items:center;gap:12px;flex:none;border-radius:999px;background:#fff;color:#11163d;text-decoration:none;font-weight:700;padding:14px 24px}
@media(max-width:1200px){.processo-novo{padding-block:76px}.processo-layout{grid-template-columns:minmax(0,1fr);gap:38px}.processo-intro{max-width:690px;padding:0 0 24px}.processo-intro h2{font-size:clamp(3rem,6vw,4.5rem)}}
@media(max-width:600px){.segmentos{padding-inline:16px}.segmentos ul{display:grid;grid-template-columns:repeat(3,1fr);gap:14px 6px}.segmentos li{font-size:.76rem;gap:5px}.segmentos svg{width:16px;height:16px}.solucoes-mosaico{grid-auto-rows:minmax(132px,1fr);gap:8px}.solucao-card{padding:14px;min-height:145px}.solucao-card:last-child{min-height:112px}.solucao-titulo{font-size:1rem}.solucao-seta{width:29px;height:29px}.diferenciais-composicao{min-height:250px}.indicadores{justify-content:space-between}.indicadores>div{gap:7px;padding-inline:10px}.indicadores strong{font-size:1.4rem}.indicadores span{font-size:.7rem}.principios{grid-template-columns:1fr}.principios article{min-height:auto}.processo-novo{padding:64px 16px 76px}.processo-layout{gap:34px}.processo-intro{padding-bottom:22px}.processo-intro .eyebrow{margin-bottom:22px}.processo-intro h2{font-size:clamp(2.35rem,10vw,3.6rem)}.processo-descricao{margin-top:20px;font-size:1.05rem}.processo-nota{margin-top:18px;font-size:.83rem}.processo-lista{gap:10px}.processo-etapa{grid-template-columns:20px minmax(0,1fr);gap:8px}.processo-lista::before{left:9px;top:42px;bottom:42px}.processo-marcador{width:16px;height:16px;border-width:3px}.processo-card{grid-template-columns:62px minmax(0,1fr) 42px;gap:10px;min-height:94px;padding:8px 9px 8px 8px;border-radius:16px}.processo-numero{min-height:76px;margin:-8px 0 -8px -8px;border-radius:14px 2px 12px 14px;font-size:1.75rem}.processo-conteudo h3{font-size:1.06rem}.processo-conteudo p{font-size:.8rem}.processo-icone{width:40px;height:40px;border-radius:13px}.processo-icone svg{width:25px;height:25px}.cta-novo{align-items:stretch;flex-direction:column;margin-inline:16px}.cta-novo .botao-branco{justify-content:center}}
@media(max-width:375px){.processo-card{grid-template-columns:52px minmax(0,1fr);gap:8px;padding:6px}.processo-numero{min-height:70px;margin:-6px 0 -6px -6px;font-size:1.55rem}.processo-icone{display:none}.processo-conteudo h3{font-size:1rem;letter-spacing:-.04em;overflow-wrap:normal;word-break:normal}.processo-conteudo p{font-size:.78rem}}
@media(max-width:400px){.solucoes-mosaico{grid-template-columns:minmax(0,1fr)}.solucao-card:last-child{grid-column:auto}}
@media(max-width:600px){.indicadores{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.indicadores>div{min-width:0;flex-direction:column;align-items:flex-start;gap:5px;padding-inline:7px}.indicadores>div:first-child{padding-left:0}.indicadores span{min-width:0}}
@media(min-width:901px) and (max-width:1080px){.solucoes-novas{grid-template-columns:1fr}.solucoes-cabeca h2{max-width:13ch}}
@media(max-width:900px){.solucoes-novas{grid-template-columns:1fr}.solucoes-cabeca h2{max-width:13ch}.solucoes-cabeca>p:not(.eyebrow){max-width:48ch}.diferenciais-novos{grid-template-columns:minmax(0,1fr)}.diferenciais-composicao{min-height:300px}.placa-ima{left:22%;top:13%;width:56%;height:70%}.diferenciais-texto{max-width:none}.sobre-novo{grid-template-columns:1fr;gap:18px}.sobre-novo h2{max-width:15ch}.sobre-corpo>p{margin-top:0}.cta-novo{margin-inline:22px}}
@media(prefers-reduced-motion:reduce){.solucao-card::before{transition:none}}

@media(prefers-reduced-motion:reduce){.processo-novo[data-animando="true"] .processo-etapa,.processo-card,.processo-icone,.processo-lista::before{transition:none!important;transform:none!important}}
</style>
