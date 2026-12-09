<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const titulo = 'Criatividade que atrai. Tecnologia que transforma.'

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

    ctx.fillStyle = '#F0392D'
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
    <svg class="hero-ima" viewBox="0 0 240 220" aria-hidden="true">
      <defs><linearGradient id="ima-metal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff"/><stop offset=".42" stop-color="#8fbaff"/><stop offset=".72" stop-color="#2868ff"/><stop offset="1" stop-color="#1230b2"/></linearGradient><filter id="ima-shadow" x="-30%" y="-30%" width="170%" height="180%"><feDropShadow dx="2" dy="12" stdDeviation="9" flood-color="#050b45" flood-opacity=".6"/></filter></defs>
      <g filter="url(#ima-shadow)" transform="rotate(-12 120 110)"><path d="M48 26h55v72c0 23 34 23 34 0V26h55v75c0 48-29 77-72 77s-72-29-72-77V26Z" fill="url(#ima-metal)" stroke="#d9e8ff" stroke-width="2"/><path d="M48 26h55v29H48z" fill="#f0392d"/><path d="M137 26h55v29h-55z" fill="#f7f8ff"/><path d="M69 62v37c0 30 15 48 42 54" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/></g>
    </svg>
    <div class="hero-texto">
      <p class="hero-kicker">Agência de marketing, design e tecnologia</p>
      <h1 :aria-label="titulo">
        <span class="hero-linha">Criatividade</span>
        <span class="hero-linha">que atrai.</span>
        <span class="hero-linha">Tecnologia que</span>
        <span class="hero-transforma"><span class="palavra">transforma.</span></span>
      </h1>
      <p class="hero-sub">
        Marketing digital, design e engenharia de software para empresas em Santos, na Baixada Santista e em São Paulo. Construímos marcas, produtos digitais e soluções para o seu negócio.
      </p>
      <div class="hero-acoes">
        <a class="botao botao-polo" href="#contato">Pedir orçamento <span aria-hidden="true">↗</span></a>
        <a class="hero-secundario" href="#solucoes">Conhecer nossas soluções</a>
      </div>
    </div>
  </section>
</template>
