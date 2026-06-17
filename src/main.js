import './style.css'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import logoUrl from '../images/logo.jpg'

gsap.registerPlugin(ScrollTrigger)

const mapsUrl =
  'https://www.google.com/maps/search/?api=1&query=Panetteria%20Pane%20di%20Dio&query_place_id=ChIJGwHCG7jDhkcR7ujk2ho9F2k'
const instagramUrl = 'https://www.instagram.com/pane.di.dio?igsh=M3JpeG14YWprOWs0'

const photos = {
  hero:
    'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=2200&q=90',
  bread:
    'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1500&q=90',
  espresso:
    'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1400&q=90',
  pastry:
    'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1500&q=90',
  counter:
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1600&q=90',
  table:
    'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1600&q=90',
}

const menu = [
  {
    title: 'Pane del giorno',
    label: 'Forno',
    text: 'Pagnotte, filoni e piccoli formati per la tavola quotidiana.',
    image: photos.bread,
  },
  {
    title: 'Colazione',
    label: 'Mattina',
    text: 'Cornetti, dolci da banco e una luce morbida appena si entra.',
    image: photos.pastry,
  },
  {
    title: 'Espresso bar',
    label: 'Banco',
    text: 'Caffè, crema, pausa veloce e profumo di forno nello stesso gesto.',
    image: photos.espresso,
  },
]

document.querySelector('#app').innerHTML = `
  <div class="loader" aria-hidden="true">
    <img src="${logoUrl}" alt="" />
    <span>Pane di Dio</span>
  </div>
  <div class="cursor" aria-hidden="true"></div>

  <header class="topbar">
    <a class="brand magnetic" href="#top" aria-label="Panetteria Pane di Dio">
      <img src="${logoUrl}" alt="Logo Panetteria Pane di Dio" />
      <span>Pane di Dio</span>
    </a>
    <nav aria-label="Navigazione principale">
      <a href="#storia">Storia</a>
      <a href="#menu">Banco</a>
      <a href="#visita">Visita</a>
    </nav>
    <a class="top-action magnetic" href="${mapsUrl}" target="_blank" rel="noreferrer">Maps</a>
  </header>

  <main id="top">
    <section class="hero">
      <div class="hero-bg" aria-hidden="true">
        <img src="${photos.hero}" alt="" />
      </div>
      <div class="hero-vignette" aria-hidden="true"></div>
      <div class="hero-noise" aria-hidden="true"></div>

      <div class="hero-grid">
        <div class="hero-copy">
          <p class="label hero-label">Panetteria & espresso bar / Milano</p>
          <h1 class="hero-title" aria-label="Pane vivo. Caffe acceso.">
            <span>Pane vivo.</span>
            <span>Caffè acceso.</span>
          </h1>
          <p class="hero-text">
            In Via Valle Isorno, Pane di Dio trasforma colazione, pane fresco e
            pausa caffè in un rito caldo di quartiere.
          </p>
          <div class="hero-actions">
            <a class="button primary magnetic" href="${mapsUrl}" target="_blank" rel="noreferrer">
              Apri indicazioni
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
            </a>
            <a class="button ghost magnetic" href="${instagramUrl}" target="_blank" rel="noreferrer">
              Instagram
            </a>
          </div>
        </div>

        <aside class="hero-card">
          <img src="${logoUrl}" alt="Logo Pane di Dio" />
          <div>
            <span>Valutazione indicata</span>
            <strong class="count" data-count="5">0.0</strong>
            <p>8 recensioni da verificare live su Google.</p>
          </div>
        </aside>
      </div>

      <div class="chapter-bar">
        <span>Via Valle Isorno, 8</span>
        <span>Milano</span>
        <span>Forno / Caffè / Colazione</span>
      </div>
    </section>

    <section class="marquee-section" aria-label="Specialità">
      <div class="marquee-track">
        <span>pane fresco</span><span>espresso</span><span>cornetti</span><span>colazione</span>
        <span>pane fresco</span><span>espresso</span><span>cornetti</span><span>colazione</span>
      </div>
    </section>

    <section id="storia" class="scene story">
      <div class="story-media">
        <img src="${photos.counter}" alt="Banco bar caldo con caffe e atmosfera da panetteria" />
        <div class="floating-note">
          <span>Ogni mattina</span>
          <strong>forno + banco</strong>
        </div>
      </div>
      <div class="story-copy">
        <p class="label">La scena</p>
        <h2>Non una pagina da bar generico. Un piccolo palco per profumo, luce e fiducia.</h2>
        <p>
          Il sito deve vendere una sensazione immediata: entrare, prendere pane,
          bere un espresso, uscire meglio di come si è arrivati.
        </p>
      </div>
    </section>

    <section id="menu" class="menu-scene">
      <div class="menu-heading scene">
        <p class="label">Al banco</p>
        <h2>Tre motivi chiari per fermarsi.</h2>
      </div>

      <div class="menu-stage">
        <div class="menu-preview">
          <img src="${menu[0].image}" alt="Anteprima prodotti Panetteria Pane di Dio" />
          <span>passa sulle voci</span>
        </div>
        <div class="menu-rows">
          ${menu
            .map(
              (item, index) => `
                <button class="menu-row magnetic" type="button" data-image="${item.image}" data-index="${index}">
                  <span>${item.label}</span>
                  <strong>${item.title}</strong>
                  <em>${item.text}</em>
                </button>
              `,
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="cinema-gallery" aria-label="Atmosfera della panetteria">
      <div class="gallery-rail">
        <figure>
          <img src="${photos.bread}" alt="Pane fresco con crosta dorata" />
          <figcaption>Crosta</figcaption>
        </figure>
        <figure>
          <img src="${photos.espresso}" alt="Espresso in tazzina bianca" />
          <figcaption>Crema</figcaption>
        </figure>
        <figure>
          <img src="${photos.pastry}" alt="Cornetti e pasticceria da colazione" />
          <figcaption>Mattina</figcaption>
        </figure>
        <figure>
          <img src="${photos.table}" alt="Tavolo caldo in un cafe" />
          <figcaption>Pausa</figcaption>
        </figure>
      </div>
    </section>

    <section id="visita" class="visit scene">
      <div>
        <p class="label">Visita</p>
        <h2>Pane di Dio, Milano.</h2>
        <address>Via Valle Isorno, 8<br />Metropolitan City of Milan, Italy</address>
      </div>
      <div class="visit-panel">
        <p>Per il sito finale mancano orari, telefono, WhatsApp e recensioni testuali. Intanto il percorso principale è semplice: Maps e Instagram.</p>
        <a class="button primary magnetic" href="${mapsUrl}" target="_blank" rel="noreferrer">Apri su Maps</a>
        <a class="button ghost magnetic" href="${instagramUrl}" target="_blank" rel="noreferrer">Guarda Instagram</a>
      </div>
    </section>
  </main>

  <footer class="footer">
    <img src="${logoUrl}" alt="Logo Pane di Dio" />
    <p>Panetteria Pane di Dio</p>
    <span>Concept moderno animato per SyenxaTech.</span>
  </footer>

  <div class="mobile-dock">
    <a href="${mapsUrl}" target="_blank" rel="noreferrer">Maps</a>
    <a href="${instagramUrl}" target="_blank" rel="noreferrer">Instagram</a>
  </div>
`

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

if (!reduceMotion) {
  const lenis = new Lenis({
    duration: 1.15,
    lerp: 0.09,
    smoothWheel: true,
    wheelMultiplier: 0.9,
  })

  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => lenis.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)

  gsap.defaults({ ease: 'power3.out' })

  const intro = gsap.timeline()
  intro
    .to('.loader img', { scale: 0.72, autoAlpha: 0, duration: 0.5, delay: 0.35 })
    .to('.loader span', { y: -12, autoAlpha: 0, duration: 0.35 }, '<')
    .to('.loader', { clipPath: 'inset(0 0 100% 0)', duration: 0.9, ease: 'power4.inOut' })
    .from('.topbar', { y: -26, autoAlpha: 0, duration: 0.7 }, '-=0.35')
    .from('.hero-bg img', { scale: 1.18, duration: 1.6 }, '-=0.85')
    .from('.hero-title span', { yPercent: 112, rotate: 3, stagger: 0.1, duration: 1.1 }, '-=1.05')
    .from('.hero-label, .hero-text, .hero-actions, .hero-card, .chapter-bar', {
      y: 24,
      autoAlpha: 0,
      stagger: 0.08,
      duration: 0.75,
    }, '-=0.65')

  gsap.to('.hero-bg img', {
    scale: 1.04,
    yPercent: 10,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1,
    },
  })

  gsap.to('.marquee-track', {
    xPercent: -50,
    ease: 'none',
    repeat: -1,
    duration: 22,
  })

  gsap.utils.toArray('.scene').forEach((scene) => {
    gsap.from(scene, {
      y: 70,
      autoAlpha: 0,
      duration: 1,
      scrollTrigger: {
        trigger: scene,
        start: 'top 78%',
        once: true,
      },
    })
  })

  gsap.from('.menu-row', {
    x: 80,
    autoAlpha: 0,
    stagger: 0.08,
    duration: 0.8,
    scrollTrigger: {
      trigger: '.menu-stage',
      start: 'top 76%',
      once: true,
    },
  })

  gsap.to('.gallery-rail', {
    x: () => -(document.querySelector('.gallery-rail').scrollWidth - window.innerWidth + 40),
    ease: 'none',
    scrollTrigger: {
      trigger: '.cinema-gallery',
      start: 'top top',
      end: () => `+=${document.querySelector('.gallery-rail').scrollWidth}`,
      scrub: 1,
      pin: true,
      invalidateOnRefresh: true,
    },
  })

  gsap.to('.count', {
    textContent: 5,
    duration: 1.3,
    snap: { textContent: 0.1 },
    onUpdate() {
      document.querySelector('.count').textContent = Number(this.targets()[0].textContent).toFixed(1)
    },
    scrollTrigger: {
      trigger: '.hero-card',
      start: 'top 85%',
      once: true,
    },
  })

  const cursor = document.querySelector('.cursor')
  const xTo = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3' })
  const yTo = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3' })
  window.addEventListener('mousemove', (event) => {
    cursor.classList.add('is-visible')
    xTo(event.clientX)
    yTo(event.clientY)
  })

  document.querySelectorAll('.magnetic').forEach((item) => {
    const itemX = gsap.quickTo(item, 'x', { duration: 0.3, ease: 'power3.out' })
    const itemY = gsap.quickTo(item, 'y', { duration: 0.3, ease: 'power3.out' })

    item.addEventListener('mousemove', (event) => {
      const rect = item.getBoundingClientRect()
      itemX((event.clientX - rect.left - rect.width / 2) * 0.16)
      itemY((event.clientY - rect.top - rect.height / 2) * 0.2)
      cursor.classList.add('is-active')
    })

    item.addEventListener('mouseleave', () => {
      itemX(0)
      itemY(0)
      cursor.classList.remove('is-active')
    })
  })
} else {
  document.querySelector('.loader')?.remove()
}

document.querySelectorAll('.menu-row').forEach((row) => {
  const updatePreview = () => {
    const preview = document.querySelector('.menu-preview img')
    preview.src = row.dataset.image
    document.querySelectorAll('.menu-row').forEach((item) => item.classList.remove('is-selected'))
    row.classList.add('is-selected')
  }

  row.addEventListener('mouseenter', updatePreview)
  row.addEventListener('focus', updatePreview)
})

window.addEventListener('load', () => ScrollTrigger.refresh())
