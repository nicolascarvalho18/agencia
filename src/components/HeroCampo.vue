<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const titulo = 'Marketing que puxa cliente pra perto.'
const palavras = titulo.split(' ')

const heroRef = ref(null)
const canvasRef = ref(null)

let pararTudo = () => {}

onMounted(() => {
  const hero = heroRef.value
  const canvas = canvasRef.value
  const ctx = canvas.getContext('2d')
  const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  let W = 0, H = 0, passo = 24, cols = 0, linhas = 0
  let ang = new Float32Array(0)
  let atraso = new Float32Array(0)
  let alvo = { x: 0, y: 0 }
  let ima = { x: 0, y: 0 }
  let inicio = 0
  let ultimoToque = -1e9
  let visivel = true
  let rodando = false
  let areasTexto = []
  const t0 = performance.now()

  function posicaoBase() {
    return { x: W * (W > 760 ? 0.72 : 0.62), y: H * (W > 760 ? 0.42 : 0.28) }
  }

  function medirTexto() {
    const h = hero.getBoundingClientRect()
    areasTexto = [...hero.querySelectorAll('h1 .palavra, .hero-sub, .hero-acoes > *')].map((el) => {
      const r = el.getBoundingClientRect()
      return [r.left - h.left - 10, r.top - h.top - 6, r.right - h.left + 10, r.bottom - h.top + 6]
    })
  }

  function atrasDoTexto(x, y) {
    return areasTexto.some((a) => x > a[0] && x < a[2] && y > a[1] && y < a[3])
  }

  function medir() {
    const r = hero.getBoundingClientRect()
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    W = r.width
    H = r.height
    canvas.width = Math.round(W * dpr)
    canvas.height = Math.round(H * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    passo = W < 600 ? 20 : 24
    cols = Math.ceil(W / passo)
    linhas = Math.ceil(H / passo)
    medirTexto()

    const base = posicaoBase()
    alvo = { ...base }
    ima = { ...base }
    ang = new Float32Array(cols * linhas)
    atraso = new Float32Array(cols * linhas)
    for (let j = 0; j < linhas; j++) {
      for (let i = 0; i < cols; i++) {
        const k = j * cols + i
        const x = i * passo + passo / 2
        const y = j * passo + passo / 2
        ang[k] = Math.random() * Math.PI
        atraso[k] = Math.hypot(x - ima.x, y - ima.y) * 0.9 + Math.random() * 120
      }
    }
  }

  function campo(x, y, nx, ny, sx, sy) {
    const dx1 = x - nx, dy1 = y - ny, dx2 = x - sx, dy2 = y - sy
    let r1 = dx1 * dx1 + dy1 * dy1 + 40
    let r2 = dx2 * dx2 + dy2 * dy2 + 40
    r1 = r1 * Math.sqrt(r1)
    r2 = r2 * Math.sqrt(r2)
    return [dx1 / r1 - dx2 / r2, dy1 / r1 - dy2 / r2]
  }

  function desenhar(agora, instantaneo) {
    ctx.clearRect(0, 0, W, H)
    const d = Math.max(60, Math.min(W, H) * 0.09)
    const nx = ima.x - d, ny = ima.y, sx = ima.x + d, sy = ima.y
    const decorrido = agora - inicio
    ctx.lineCap = 'round'

    for (let j = 0; j < linhas; j++) {
      for (let i = 0; i < cols; i++) {
        const k = j * cols + i
        const x = i * passo + passo / 2
        const y = j * passo + passo / 2
        const [bx, by] = campo(x, y, nx, ny, sx, sy)
        const mag = Math.hypot(bx, by)
        if (!mag) continue
        const forca = Math.min(1, Math.pow(mag * 20000, 0.6))

        let a = ang[k]
        if (instantaneo) {
          a = Math.atan2(by, bx)
        } else if (decorrido > atraso[k]) {
          let diff = Math.atan2(by, bx) - a
          diff = Math.atan2(Math.sin(2 * diff), Math.cos(2 * diff)) / 2
          a += diff * (0.1 + forca * 0.18)
        }
        ang[k] = a

        const len = 4 + forca * (passo * 0.42)
        const ux = Math.cos(a) * len * 0.5
        const uy = Math.sin(a) * len * 0.5
        const alfa = (0.14 + forca * 0.5) * (atrasDoTexto(x, y) ? 0.25 : 1)
        ctx.strokeStyle = 'rgba(255,255,255,' + alfa.toFixed(3) + ')'
        ctx.lineWidth = 1 + forca * 0.9
        ctx.beginPath()
        ctx.moveTo(x - ux, y - uy)
        ctx.lineTo(x + ux, y + uy)
        ctx.stroke()
      }
    }

    ctx.fillStyle = '#EF3B2D'
    ctx.beginPath(); ctx.arc(nx, ny, 7, 0, Math.PI * 2); ctx.fill()
    ctx.fillStyle = '#FFFFFF'
    ctx.beginPath(); ctx.arc(sx, sy, 7, 0, Math.PI * 2); ctx.fill()
  }

  let quadroId = 0
  function quadro(agora) {
    if (!visivel) { rodando = false; return }
    if (agora - ultimoToque > 2500) {
      const base = posicaoBase()
      const t = (agora - t0) / 1000
      const amp = Math.min(W, H) * 0.1
      alvo = { x: base.x + Math.sin(t * 0.35) * amp, y: base.y + Math.sin(t * 0.5) * amp * 0.6 }
    }
    ima.x += (alvo.x - ima.x) * 0.08
    ima.y += (alvo.y - ima.y) * 0.08
    desenhar(agora, false)
    quadroId = requestAnimationFrame(quadro)
  }

  function ligar() {
    if (reduzir || rodando) return
    rodando = true
    quadroId = requestAnimationFrame(quadro)
  }

  function mover(e) {
    const r = hero.getBoundingClientRect()
    alvo = { x: e.clientX - r.left, y: e.clientY - r.top }
    ultimoToque = performance.now()
    if (reduzir) { ima = { ...alvo }; desenhar(0, true); return }
    ligar()
  }
  const soltar = () => { ultimoToque = -1e9 }

  hero.addEventListener('pointermove', mover)
  hero.addEventListener('pointerdown', mover)
  hero.addEventListener('pointerleave', soltar)

  const obs = new IntersectionObserver((e) => {
    visivel = e[0].isIntersecting
    if (visivel) ligar()
  })
  obs.observe(hero)

  let espera
  function aoRedimensionar() {
    clearTimeout(espera)
    espera = setTimeout(() => {
      medir()
      inicio = -1e9
      if (reduzir) desenhar(0, true)
    }, 150)
  }
  window.addEventListener('resize', aoRedimensionar)

  medir()
  document.fonts?.ready.then(medirTexto)
  const remedir = setTimeout(medirTexto, 1600)

  if (reduzir) {
    desenhar(0, true)
  } else {
    inicio = performance.now() + 250
    desenhar(performance.now(), false)
    ligar()
  }

  pararTudo = () => {
    cancelAnimationFrame(quadroId)
    clearTimeout(remedir)
    clearTimeout(espera)
    obs.disconnect()
    window.removeEventListener('resize', aoRedimensionar)
    hero.removeEventListener('pointermove', mover)
    hero.removeEventListener('pointerdown', mover)
    hero.removeEventListener('pointerleave', soltar)
  }
})

onBeforeUnmount(() => pararTudo())
</script>

<template>
  <section id="inicio" ref="heroRef" class="hero">
    <canvas ref="canvasRef" class="campo" aria-hidden="true"></canvas>
    <div class="hero-texto">
      <h1 :aria-label="titulo">
        <template v-for="(p, i) in palavras" :key="i">
          <span class="palavra" aria-hidden="true"><span :style="{ '--i': i }">{{ p }}</span></span>{{ i < palavras.length - 1 ? ' ' : '' }}
        </template>
      </h1>
      <p class="hero-sub">
        Agência de marketing digital para negócios que querem vender mais pelo WhatsApp.
        A Ímã cuida dos anúncios, das redes sociais, do site e do atendimento automático.
      </p>
      <div class="hero-acoes">
        <a class="botao botao-polo" href="#contato">Quero uma análise gratuita</a>
        <a class="link-claro" href="#diagnostico">Descobrir o que meu negócio precisa</a>
      </div>
      <p class="hero-garantia">Sem custo e sem compromisso.</p>
    </div>
  </section>
</template>
