<script setup lang="ts">
/** Ticketify B2B marketing landing — structure & copy per ticketify-landing-spec.md.
 *  Art direction: light, airy SaaS (per reference: TicketsCandy / Ticketly) — white surfaces,
 *  pastel blobs & confetti dots, floating dashboard cards, pill buttons, marker highlights.
 *  Bilingual (CS default / EN) via the same useLang/useT mechanism as the rest of the app. */
definePageMeta({ layout: false })

const t = useT()
const lang = useLang()

useHead({
  title: 'Ticketify — Každá prodaná vstupenka má svůj zdroj',
  meta: [
    { name: 'description', content: 'Ticketify propojuje prodej vstupenek s marketingovou analytikou. Zjistěte, které kampaně, partneři a kanály vám reálně vydělávají.' }
  ]
})

/* — dashboard mockup data (numbers stay locale-formatted data, not translated) — */
const CHANNELS = [
  { name: 'Facebook', count: 438, pct: 100, color: '#6366f1' },
  { name: 'Newsletter', count: 282, pct: 64, color: '#10b981' },
  { name: 'Instagram', count: 91, pct: 21, color: '#0ea5e9' },
  { name: 'Partner', count: 66, pct: 15, color: '#f59e0b' }
]
const chName = (c: typeof CHANNELS[number]) => c.name

/* sparkline for the sales trend (viewBox 0 0 100 34) */
const TREND = '0,30 9,27 18,28 27,22 36,24 45,18 54,19 63,13 72,15 81,9 90,10 100,4'

/* — "what your data looks like" fake dashboard — */
const DATA_CARDS = [
  { name: 'Facebook Ads', n: '248', rev: '234 000 Kč', roi: 'ROI 6,8×', up: true },
  { name: 'Instagram', n: '37', rev: '29 000 Kč', roi: 'ROI 0,9×', up: false },
  { name: 'Newsletter', n: '341', rev: '312 000 Kč', roi: 'ROI ∞', up: true },
  { name: 'Partner A', n: '87', rev: '78 000 Kč', roi: 'ROI 4,2×', up: true }
]

const PROBLEM_CHANNELS = ['Facebook Ads', 'Instagram', 'Google Ads', 'Partner', 'Influencer', 'Newsletter']

/* — contact form (prototype) — */
const form = reactive({ name: '', org: '', email: '', phone: '' })
const submitted = ref(false)
const emailOk = computed(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
const canSubmit = computed(() => !!form.name.trim() && !!form.org.trim() && emailOk.value && !!form.phone.trim())
const submit = () => { if (canSubmit.value) submitted.value = true }

/* — scroll reveal — */
onMounted(() => {
  const io = new IntersectionObserver(
    entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) } }),
    { threshold: 0.12 }
  )
  document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el))
})
</script>

<template>
  <div class="landing">
    <!-- ======= NAV ======= -->
    <header class="nav">
      <div class="nav-inner">
        <a href="#" class="nav-logo" aria-label="Ticketify">
          <svg width="104" height="18" viewBox="0 0 299 52" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M62.4 0C64.946 0 67.388 1.01137 69.1884 2.81172C70.9888 4.61208 72 7.05392 72 9.6V19C69.3492 19 67.2 21.149 67.2 23.8C67.2 26.4096 69.2824 28.5328 71.876 28.5984L72 28.6V38.4C72 40.946 70.9888 43.388 69.1884 45.1884C67.388 46.9888 64.946 48 62.4 48H9.6C7.05392 48 4.61208 46.9888 2.81172 45.1884C1.01137 43.388 0 40.946 0 38.4V29C2.65097 29 4.8 26.851 4.8 24.2C4.8 21.549 2.65097 19.4 0 19.4V9.6C0 7.05392 1.01137 4.61208 2.81172 2.81172C4.61208 1.01137 7.05392 0 9.6 0H62.4ZM48.4372 15.0922C47.7148 14.409 46.5752 14.4407 45.892 15.1629L33.2055 28.5738L28.5133 23.5688C27.8334 22.8435 26.694 22.8068 25.9688 23.4867C25.2435 24.1666 25.2068 25.306 25.8867 26.0312L31.8867 32.4312C32.226 32.7932 32.7 32.9989 33.1961 33C33.6922 33.0011 34.1669 32.7975 34.5078 32.4371L48.508 17.6371C49.1908 16.9149 49.1592 15.7754 48.4372 15.0922Z" fill="#6366F1" />
            <path d="M93.171 41.7778V11.0089H82V6H109.953V11.0089H98.7823V41.7778H93.171Z" fill="currentColor" />
            <path d="M114.615 41.7778V16.58H119.95V41.7778H114.615ZM117.309 13.1556C116.273 13.1556 115.392 12.8318 114.666 12.1844C113.976 11.5029 113.631 10.6341 113.631 9.57778C113.631 8.52149 113.976 7.66962 114.666 7.02222C115.392 6.34073 116.273 6 117.309 6C118.379 6 119.26 6.34073 119.95 7.02222C120.641 7.66962 120.986 8.52149 120.986 9.57778C120.986 10.6341 120.641 11.5029 119.95 12.1844C119.26 12.8318 118.379 13.1556 117.309 13.1556Z" fill="currentColor" />
            <path d="M139.977 41.7778C137.525 41.7778 135.298 41.2733 133.295 40.2642C131.326 39.2552 129.755 37.792 128.581 35.8748C127.441 33.9576 126.871 31.6537 126.871 28.9629V28.307C126.871 25.6162 127.441 23.329 128.581 21.4454C129.755 19.5283 131.326 18.0651 133.295 17.0561C135.298 16.0134 137.525 15.4921 139.977 15.4921C142.429 15.4921 144.518 15.9293 146.245 16.8038C147.972 17.6783 149.353 18.8388 150.389 20.285C151.46 21.7313 152.151 23.329 152.462 25.078L147.281 26.1375C147.108 25.0276 146.746 24.0185 146.193 23.1104C145.641 22.2022 144.864 21.4791 143.862 20.9409C142.861 20.4028 141.6 20.1337 140.08 20.1337C138.596 20.1337 137.249 20.47 136.04 21.1427C134.866 21.7818 133.933 22.7236 133.242 23.9681C132.552 25.1789 132.206 26.6589 132.206 28.4079V28.862C132.206 30.611 132.552 32.1077 133.242 33.3522C133.933 34.5967 134.866 35.5385 136.04 36.1776C137.249 36.8166 138.596 37.1362 140.08 37.1362C142.325 37.1362 144.035 36.5812 145.209 35.4712C146.383 34.3276 147.126 32.8813 147.437 31.1323L152.617 32.2927C152.203 34.0081 151.46 35.589 150.389 37.0353C149.353 38.4815 147.972 39.6418 146.245 40.5165C144.518 41.3572 142.429 41.7778 139.977 41.7778Z" fill="currentColor" />
            <path d="M158.502 41.7778V6H163.795V26.3933H164.618L174.588 16.58H181.63L168.832 28.7956L182.041 41.7778H175.051L164.618 31.3H163.795V41.7778H158.502Z" fill="currentColor" />
            <path d="M197.166 41.7778C194.582 41.7778 192.326 41.2563 190.397 40.2138C188.467 39.1374 186.951 37.6407 185.849 35.7235C184.781 33.7727 184.247 31.5191 184.247 28.9629V28.3574C184.247 25.7675 184.781 23.514 185.849 21.5968C186.917 19.646 188.398 18.1492 190.293 17.1065C192.222 16.0302 194.444 15.4921 196.959 15.4921C199.405 15.4921 201.541 16.0302 203.366 17.1065C205.227 18.1492 206.674 19.6123 207.707 21.4959C208.741 23.3795 209.258 25.5825 209.258 28.1052V30.0728H189.673C189.742 32.2591 190.483 34.0081 191.895 35.3199C193.342 36.598 195.133 37.2371 197.269 37.2371C199.267 37.2371 200.766 36.7998 201.765 35.9253C202.798 35.0508 203.59 34.0417 204.142 32.8982L208.534 35.1181C208.052 36.0598 207.345 37.0521 206.415 38.0947C205.52 39.1374 204.331 40.0119 202.85 40.7183C201.368 41.4246 199.474 41.7778 197.166 41.7778ZM189.724 26.0871H203.831C203.694 24.2035 203.005 22.7404 201.765 21.6977C200.525 20.6214 198.905 20.0832 196.907 20.0832C194.909 20.0832 193.273 20.6214 191.998 21.6977C190.758 22.7404 190 24.2035 189.724 26.0871Z" fill="currentColor" />
            <path d="M224.24 41.7778C222.697 41.7778 221.462 41.317 220.536 40.3954C219.644 39.4738 219.198 38.245 219.198 36.709V20.9905H212.2V16.5361H219.198V8.19048H224.497V16.5361H232.061V20.9905H224.497V35.7874C224.497 36.8114 224.977 37.3234 225.938 37.3234H231.237V41.7778H224.24Z" fill="currentColor" />
            <path d="M238.93 41.7778V16.58H244.266V41.7778H238.93ZM241.624 13.1556C240.587 13.1556 239.707 12.8318 238.982 12.1844C238.291 11.5029 237.946 10.6341 237.946 9.57778C237.946 8.52149 238.291 7.66962 238.982 7.02222C239.707 6.34073 240.587 6 241.624 6C242.694 6 243.575 6.34073 244.266 7.02222C244.956 7.66962 245.302 8.52149 245.302 9.57778C245.302 10.6341 244.956 11.5029 244.266 12.1844C243.575 12.8318 242.694 13.1556 241.624 13.1556Z" fill="currentColor" />
            <path d="M256.871 41.7778V21.0267H249.715V16.58H256.871V11.06C256.871 9.52667 257.338 8.3 258.272 7.38C259.205 6.46 260.45 6 262.005 6H268.591V10.4467H263.716C262.714 10.4467 262.213 10.9578 262.213 11.98V16.58H269.576V21.0267H262.213V41.7778H256.871Z" fill="currentColor" />
            <path d="M277.948 52V47.3535H292.242C293.213 47.3535 293.698 46.8373 293.698 45.8047V37.9573H292.866C292.555 38.6457 292.069 39.3169 291.411 39.9708C290.787 40.5903 289.938 41.1066 288.864 41.5196C287.789 41.9327 286.438 42.1392 284.809 42.1392C282.869 42.1392 281.136 41.7088 279.611 40.8485C278.087 39.9882 276.891 38.7662 276.025 37.1829C275.158 35.5997 274.725 33.7239 274.725 31.5556V16.2222H280.079V31.1425C280.079 33.3453 280.634 34.9802 281.742 36.0471C282.851 37.0797 284.394 37.596 286.369 37.596C288.552 37.596 290.302 36.8732 291.618 35.4276C292.97 33.982 293.646 31.8825 293.646 29.1291V16.2222H299V46.8889C299 48.4377 298.532 49.6768 297.597 50.6061C296.695 51.5354 295.448 52 293.854 52H277.948Z" fill="currentColor" />
          </svg>
        </a>
        <nav class="nav-links">
          <a href="#reseni">{{ t('landing.nav.solution') }}</a>
          <a href="#jak">{{ t('landing.nav.how') }}</a>
          <a href="#analytika">{{ t('landing.nav.analytics') }}</a>
          <a href="#proc">{{ t('landing.nav.why') }}</a>
        </nav>
        <div class="nav-right">
          <div class="lang" role="group" aria-label="Language">
            <button :class="{ on: lang === 'cs' }" @click="lang = 'cs'">CS</button>
            <span>·</span>
            <button :class="{ on: lang === 'en' }" @click="lang = 'en'">EN</button>
          </div>
          <a href="#kontakt" class="btn btn-pri btn-sm">{{ t('landing.nav.cta') }}</a>
        </div>
      </div>
    </header>

    <!-- ======= 1 · HERO ======= -->
    <section class="hero">
      <div class="hero-inner">
        <div class="hero-copy">
          <p class="pill anim d1">✦ Ticketing × marketing</p>
          <h1 class="h1 anim d2">
            {{ t('landing.hero.headline1') }}
            <span class="hl">{{ t('landing.hero.headline2') }}</span>
          </h1>
          <p class="hero-sub anim d3">{{ t('landing.hero.sub') }}</p>
          <div class="hero-ctas anim d4">
            <a href="#kontakt" class="btn btn-pri">{{ t('landing.hero.ctaDemo') }}</a>
            <a href="#kontakt" class="btn btn-sec">{{ t('landing.hero.ctaInterest') }} →</a>
          </div>
        </div>

        <!-- floating dashboard composition -->
        <div class="visual anim d3" aria-hidden="true">
          <span class="blob blob-i" /><span class="blob blob-s" /><span class="blob blob-a" />
          <div class="vcard vcard-main">
            <div class="vhead">
              <span>{{ t('landing.dash.title') }}</span>
              <span class="vlive"><i />{{ t('landing.dash.live') }}</span>
            </div>
            <div class="vchart">
              <p class="vsub">{{ t('landing.dash.trend') }}</p>
              <svg viewBox="0 0 100 34" preserveAspectRatio="none">
                <polygon :points="`0,34 ${TREND} 100,34`" fill="rgba(99,102,241,0.12)" />
                <polyline :points="TREND" fill="none" stroke="#6366f1" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" />
              </svg>
            </div>
            <div class="vchannels">
              <p class="vsub">{{ t('landing.dash.channels') }}</p>
              <div v-for="c in CHANNELS" :key="c.name" class="vch">
                <span class="vch-name">{{ chName(c) }}</span>
                <span class="vch-bar"><i :style="{ width: c.pct + '%', background: c.color }" /></span>
                <span class="vch-pct">{{ c.count }} {{ t('landing.dash.count') }}</span>
              </div>
            </div>
          </div>
          <div class="vcard vcard-rev">
            <p class="vsub">{{ t('landing.dash.revenue') }}</p>
            <p class="vbig">748 000 Kč</p>
            <p class="vdelta">ROI 5,2×</p>
          </div>
          <div class="vcard vcard-src">
            <span class="vsrc-ico">🔗</span>
            <div>
              <p class="vsrc-t">instagram/leto-25</p>
              <p class="vsrc-s">+128 {{ t('landing.dash.tickets').toLowerCase() }}</p>
            </div>
          </div>
        </div>
      </div>

    </section>

    <!-- ======= 2 · PROBLEM ======= -->
    <section class="problem" data-reveal>
      <div class="narrow">
        <h2 class="h2">{{ t('landing.problem.heading') }}</h2>
        <p class="lead">{{ t('landing.problem.text1') }}</p>
        <div class="unknowns">
          <div v-for="ch in PROBLEM_CHANNELS" :key="ch" class="unk">
            <p class="unk-name">{{ ch }}</p>
            <p class="unk-q">?</p>
          </div>
        </div>
        <p class="problem-strong">{{ t('landing.problem.strong') }}</p>
      </div>
    </section>

    <!-- ======= 3 · SOLUTION ======= -->
    <section id="reseni" class="sect sect-tint">
      <div class="wide">
        <h2 class="h2 center" data-reveal>{{ t('landing.solution.heading').split('.')[0] }}</h2>
        <div class="feats">
          <article class="feat" data-reveal>
            <span class="feat-ico ico-i">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v16a2 2 0 0 0 2 2h16" /><rect x="7" y="11" width="3" height="6" rx="0.5" /><rect x="12" y="7" width="3" height="10" rx="0.5" /><rect x="17" y="4" width="3" height="13" rx="0.5" /></svg>
            </span>
            <h3>{{ t('landing.solution.f1t') }}</h3>
            <p>{{ t('landing.solution.f1') }}</p>
          </article>
          <article class="feat" data-reveal>
            <span class="feat-ico ico-s">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg>
            </span>
            <h3>{{ t('landing.solution.f2t') }}</h3>
            <p>{{ t('landing.solution.f2') }}</p>
          </article>
          <article class="feat" data-reveal>
            <span class="feat-ico ico-a">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" /></svg>
            </span>
            <h3>{{ t('landing.solution.f3t') }}</h3>
            <p>{{ t('landing.solution.f3') }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- ======= what your data looks like ======= -->
    <section id="data" class="sect">
      <div class="wide">
        <p class="kicker kicker-ink center-k" data-reveal><span class="kicker-dot" />{{ t('landing.data.label') }}</p>
        <h2 class="h2 center" data-reveal>{{ t('landing.data.heading') }}</h2>
        <div class="dgrid">
          <article v-for="d in DATA_CARDS" :key="d.name" class="dcard" data-reveal>
            <p class="dcard-name">{{ d.name }}</p>
            <p class="dcard-big">{{ d.n }} <span>{{ t('landing.dash.count') }}</span></p>
            <p class="dcard-rev">{{ d.rev }}</p>
            <span class="roi" :class="d.up ? 'roi-up' : 'roi-dn'">{{ d.roi }}</span>
          </article>
        </div>
        <p class="punch" data-reveal>{{ t('landing.data.punchPre') }} <b>{{ t('landing.data.punchHl') }}</b>.</p>
      </div>
    </section>

    <!-- ======= mid CTA ======= -->
    <section class="midcta-sect">
      <div class="wide">
        <div class="midcta" data-reveal>
          <span class="band-blob band-blob-1" /><span class="band-blob band-blob-2" />
          <div class="midcta-copy">
            <h2 class="h2">{{ t('landing.midcta.title') }}</h2>
            <p>{{ t('landing.midcta.text') }}</p>
          </div>
          <a href="#kontakt" class="btn btn-volt midcta-btn">{{ t('landing.midcta.cta') }} →</a>
        </div>
      </div>
    </section>

    <!-- ======= 4 · HOW IT WORKS ======= -->
    <section id="jak" class="sect">
      <div class="wide">
        <h2 class="h2 center" data-reveal>{{ t('landing.how.heading') }}</h2>
        <div class="steps">
          <article v-for="n in 4" :key="n" class="step" data-reveal>
            <p class="step-n">/ 0{{ n }}</p>
            <h3>{{ t(`landing.how.s${n}t`) }}</h3>
            <p class="step-text">{{ t(`landing.how.s${n}`) }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- ======= 5 · ANALYTICS ======= -->
    <section id="analytika" class="sect sect-tint">
      <div class="wide split">
        <div data-reveal>
          <h2 class="h2">{{ t('landing.analytics.heading') }}</h2>
          <p class="lead left">{{ t('landing.analytics.intro') }}</p>
          <ul class="checks">
            <li v-for="n in 4" :key="n">
              <span class="chk">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
              </span>
              {{ t(`landing.analytics.b${n}`) }}
            </li>
          </ul>
        </div>

        <div class="visual visual-static" data-reveal aria-hidden="true">
          <span class="blob blob-i2" />
          <div class="vcard vcard-main">
            <div class="vhead">
              <span>{{ t('landing.analytics.sources') }}</span>
              <span class="vlive"><i />{{ t('landing.dash.live') }}</span>
            </div>
            <div class="donut-row">
              <div class="donut" :style="{ background: `conic-gradient(#6366f1 0 42%, #0ea5e9 42% 69%, #10b981 69% 87%, #f59e0b 87% 100%)` }">
                <span class="donut-hole"><b>3 412</b>{{ t('landing.dash.tickets') }}</span>
              </div>
              <div class="donut-legend">
                <p v-for="c in CHANNELS" :key="c.name"><i :style="{ background: c.color }" />{{ chName(c) }}<b>{{ c.pct }} %</b></p>
              </div>
            </div>
            <div class="vkpis">
              <div class="vkpi">
                <p class="vsub">{{ t('landing.analytics.conversions') }}</p>
                <p class="vbig">4,8 %</p>
              </div>
              <div class="vkpi">
                <p class="vsub">{{ t('landing.analytics.roi') }}</p>
                <p class="vbig">Instagram · 6,1×</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ======= 6 · WHY ======= -->
    <section id="proc" class="sect">
      <div class="wide">
        <h2 class="h2 center" data-reveal>{{ t('landing.why.heading') }}</h2>
        <div class="compare">
          <article class="cmp cmp-old" data-reveal>
            <h3>{{ t('landing.why.oldTitle') }}</h3>
            <p class="cmp-row">
              <span class="v">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
              </span>
              {{ t('landing.why.o1') }}
            </p>
            <p v-for="n in 3" :key="n" class="cmp-row">
              <span class="x">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
              </span>
              {{ t(`landing.why.o${n + 1}`) }}
            </p>
          </article>
          <article class="cmp cmp-new" data-reveal>
            <h3>{{ t('landing.why.newTitle') }}</h3>
            <p v-for="n in 4" :key="n" class="cmp-row">
              <span class="v">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
              </span>
              {{ t(`landing.why.n${n}`) }}
            </p>
          </article>
        </div>
        <p class="motto" data-reveal>{{ t('landing.why.mottoPre') }} <b>{{ t('landing.why.mottoHl') }}</b></p>
      </div>
    </section>

    <!-- ======= 7 · CONTACT ======= -->
    <section id="kontakt" class="sect sect-cta">
      <div class="wide">
        <div class="cta-band" data-reveal>
          <span class="band-blob band-blob-1" /><span class="band-blob band-blob-2" />
          <h2 class="h2 h2-inv">{{ t('landing.contact.heading') }}</h2>
          <p class="band-sub">{{ t('landing.contact.sub') }}</p>

          <form v-if="!submitted" class="form" @submit.prevent="submit">
            <div class="form-grid">
              <label class="field">
                <span>{{ t('landing.contact.name') }}</span>
                <input v-model="form.name" type="text" name="name" autocomplete="name">
              </label>
              <label class="field">
                <span>{{ t('landing.contact.org') }}</span>
                <input v-model="form.org" type="text" name="organization" autocomplete="organization">
              </label>
              <label class="field">
                <span>{{ t('landing.contact.email') }}</span>
                <input v-model="form.email" type="email" name="email" autocomplete="email">
              </label>
              <label class="field">
                <span>{{ t('landing.contact.phone') }}</span>
                <input v-model="form.phone" type="tel" name="phone" autocomplete="tel">
              </label>
            </div>
            <button type="submit" class="btn btn-volt" :disabled="!canSubmit">{{ t('landing.contact.submit') }}</button>
            <p class="form-note">{{ t('landing.contact.protoNote') }}</p>
          </form>

          <div v-else class="form-done">
            <p class="form-done-title">{{ t('landing.contact.thanksTitle') }} 🎉</p>
            <p class="form-done-text">{{ t('landing.contact.thanksText') }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ======= 8 · FOOTER ======= -->
    <footer class="foot">
      <div class="wide foot-grid">
        <p class="foot-tag">{{ t('landing.footer.tagline') }}</p>
        <nav class="foot-links">
          <a href="mailto:info@ticketify.cc">info@ticketify.cc</a>
          <NuxtLink to="/">{{ t('landing.footer.adminDemo') }}</NuxtLink>
          <NuxtLink to="/s/cvf/vnl-cze-pol">{{ t('landing.footer.storeDemo') }}</NuxtLink>
        </nav>
        <p class="foot-c">© 2026 Ticketify</p>
      </div>
    </footer>
  </div>
</template>

<style scoped>
/* ————— tokens ————— */
.landing {
  --ink: #0f172a;
  --mut: #64748b;
  --pri: #6366f1;
  --pri-soft: #e0e7ff;
  --sky-soft: #e0f2fe;
  --amber-soft: #fef3c7;
  --mint-soft: #d1fae5;
  --bg: #ffffff;
  --tint: #f8faff;
  --ring: #e2e8f0;
  --volt: #fbbf24;
  background: var(--bg);
  color: var(--ink);
  font-size: 16px;
  line-height: 1.55;
  overflow-x: clip;
  scroll-behavior: smooth;
}

/* ————— type ————— */
.h1 { font-size: clamp(2.5rem, 5.4vw, 4.1rem); font-weight: 800; letter-spacing: -0.03em; line-height: 1.06; margin: 1.1rem 0 0; }
.hl { color: var(--pri); position: relative; white-space: nowrap; }
.h2 { font-size: clamp(1.8rem, 3.4vw, 2.6rem); font-weight: 800; letter-spacing: -0.025em; line-height: 1.15; margin: 0; }
.h2-inv { color: #fff; text-align: center; }
.center { text-align: center; max-width: 46rem; margin-inline: auto; }
.lead { max-width: 40rem; margin: 1.3rem auto 0; color: var(--mut); font-size: 1.06rem; text-align: center; }
.lead.left { margin-inline: 0; text-align: left; }
.pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: var(--pri-soft);
  color: var(--pri);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  border-radius: 999px;
  padding: 0.42rem 0.95rem;
  margin: 0;
}

/* ————— buttons ————— */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.9rem 1.8rem;
  font-weight: 700;
  font-size: 0.95rem;
  border-radius: 999px;
  text-decoration: none;
  border: 0;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: transform 0.18s ease, box-shadow 0.18s ease, opacity 0.18s ease;
}
.btn-pri { background: var(--pri); color: #fff; }
.btn-pri:hover { background: #5457e5; transform: translateY(-1px); }
.btn-sec { background: #fff; color: var(--ink); box-shadow: inset 0 0 0 1.5px var(--ring); }
.btn-sec:hover { background: #f8fafc; transform: translateY(-1px); }
.btn-sm { padding: 0.55rem 1.15rem; font-size: 0.85rem; }
.btn-volt { background: var(--volt); color: #422006; width: 100%; margin-top: 1.5rem; }
.btn-volt:hover:not(:disabled) { background: #f5b012; transform: translateY(-1px); }
.btn-volt:disabled { opacity: 0.55; cursor: not-allowed; box-shadow: none; }

/* ————— nav ————— */
.nav { position: sticky; top: 0; z-index: 30; background: rgba(255, 255, 255, 0.85); backdrop-filter: blur(12px); border-bottom: 1px solid rgba(226, 232, 240, 0.7); }
.nav-inner { display: flex; align-items: center; gap: 2rem; max-width: 1160px; margin: 0 auto; padding: 0.95rem 1.5rem; }
.nav-logo { color: var(--ink); display: inline-flex; }
.nav-links { display: none; gap: 1.7rem; margin-left: auto; }
.nav-links a { color: var(--mut); text-decoration: none; font-size: 0.92rem; font-weight: 600; transition: color 0.15s; }
.nav-links a:hover { color: var(--ink); }
.nav-right { display: flex; align-items: center; gap: 1rem; margin-left: auto; }
@media (min-width: 980px) { .nav-right { margin-left: 0; } .nav-links { display: flex; } }
.lang { display: inline-flex; align-items: center; gap: 0.25rem; color: #cbd5e1; font-size: 0.82rem; }
.lang button { background: none; border: 0; padding: 0.2rem 0.15rem; color: var(--mut); font-weight: 700; font-size: 0.82rem; cursor: pointer; }
.lang button.on { color: var(--pri); }

/* ————— hero ————— */
.hero {
  position: relative;
  background:
    radial-gradient(56% 60% at 82% 0%, #eef2ff 0%, transparent 60%),
    radial-gradient(40% 44% at 4% 90%, #f0f9ff 0%, transparent 60%),
    var(--bg);
  overflow: clip;
}
.hero-inner { display: grid; gap: 3.6rem; max-width: 1160px; margin: 0 auto; padding: 4.2rem 1.5rem 3.4rem; }
@media (min-width: 1024px) { .hero-inner { grid-template-columns: 1.02fr 0.98fr; align-items: center; padding-top: 5.4rem; padding-bottom: 4.4rem; } }
.hero-sub { max-width: 32rem; margin: 1.3rem 0 0; color: var(--mut); font-size: 1.1rem; }
.hero-ctas { display: flex; flex-wrap: wrap; gap: 0.8rem; margin-top: 2rem; }

.anim { opacity: 0; transform: translateY(18px); animation: rise 0.65s cubic-bezier(0.2, 0.7, 0.2, 1) forwards; }
.d1 { animation-delay: 0.05s; }
.d2 { animation-delay: 0.14s; }
.d3 { animation-delay: 0.26s; }
.d4 { animation-delay: 0.4s; }
@keyframes rise { to { opacity: 1; transform: none; } }

/* ————— visual composition ————— */
.visual { position: relative; justify-self: center; width: min(100%, 460px); padding: 1.6rem 0 2.4rem; }
.blob { position: absolute; border-radius: 999px; filter: blur(46px); opacity: 0.55; z-index: 0; }
.blob-i { width: 260px; height: 260px; background: var(--pri-soft); top: -30px; right: -50px; }
.blob-s { width: 200px; height: 200px; background: var(--sky-soft); bottom: -20px; left: -60px; }
.blob-a { width: 130px; height: 130px; background: var(--amber-soft); bottom: 60px; right: -20px; }
.blob-i2 { width: 280px; height: 280px; background: var(--pri-soft); top: -40px; left: -60px; }

.vcard { position: relative; z-index: 1; background: #fff; border: 1px solid var(--ring); border-radius: 18px; box-shadow: 0 24px 60px rgba(15, 23, 42, 0.1); }
.vcard-main { padding: 1.15rem 1.25rem 1.1rem; animation: floaty 7s ease-in-out infinite; }
@keyframes floaty { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-9px); } }
.vhead { display: flex; justify-content: space-between; align-items: center; font-weight: 700; font-size: 0.92rem; padding-bottom: 0.85rem; }
.vlive { display: inline-flex; align-items: center; gap: 0.4rem; color: #10b981; font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; }
.vlive i { width: 7px; height: 7px; border-radius: 999px; background: #10b981; animation: blink 1.6s infinite; }
@keyframes blink { 50% { opacity: 0.25; } }
.vsub { margin: 0 0 0.4rem; font-size: 0.68rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--mut); font-weight: 600; }
.vchart svg { display: block; width: 100%; height: 78px; border-radius: 10px; background: #f8fafc; }
.vchannels { margin-top: 0.95rem; }
.vch { display: grid; grid-template-columns: 5.6rem 1fr auto; align-items: center; gap: 0.6rem; padding: 0.3rem 0; }
.vch-name { font-size: 0.82rem; color: var(--ink); font-weight: 600; }
.vch-bar { height: 8px; border-radius: 999px; background: #eef2f7; overflow: hidden; }
.vch-bar i { display: block; height: 100%; border-radius: 999px; }
.vch-pct { font-size: 0.8rem; font-weight: 700; text-align: right; font-variant-numeric: tabular-nums; }
.vbig { margin: 0.15rem 0 0; font-size: 1.15rem; font-weight: 800; letter-spacing: -0.01em; white-space: nowrap; }
.vdelta { margin: 0.15rem 0 0; font-size: 0.78rem; font-weight: 700; color: #10b981; }
.vcard-rev { position: absolute; z-index: 2; top: 5.1rem; left: 0.3rem; padding: 0.85rem 1.05rem; animation: floaty 8s 0.6s ease-in-out infinite; }
.vcard-src { position: absolute; z-index: 2; bottom: 0.6rem; right: 0.3rem; display: flex; align-items: center; gap: 0.65rem; padding: 0.7rem 0.95rem; animation: floaty 9s 1.1s ease-in-out infinite; }
@media (min-width: 1024px) {
  .vcard-rev { left: -1.7rem; }
  .vcard-src { right: -1rem; }
}
.vsrc-ico { display: inline-flex; align-items: center; justify-content: center; width: 34px; height: 34px; border-radius: 10px; background: var(--pri-soft); font-size: 0.95rem; }
.vsrc-t { margin: 0; font-size: 0.8rem; font-weight: 700; }
.vsrc-s { margin: 0.05rem 0 0; font-size: 0.72rem; color: #10b981; font-weight: 700; }
.visual-static { padding: 0; }
.visual-static .vcard-main { animation: none; }

/* ————— problem ————— */
.problem { position: relative; padding: 5.2rem 1.5rem 5.6rem; }
.narrow { max-width: 860px; margin: 0 auto; text-align: center; }
.unknowns { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.7rem; margin-top: 2.1rem; }
@media (min-width: 640px) { .unknowns { grid-template-columns: repeat(3, 1fr); } }
@media (min-width: 1024px) { .unknowns { grid-template-columns: repeat(6, 1fr); } }
.unk { border: 1.5px dashed #cbd5e1; border-radius: 16px; padding: 1rem 0.5rem 0.85rem; background: #fff; }
.unk-name { margin: 0; font-size: 0.84rem; font-weight: 600; color: var(--mut); }
.unk-q { margin: 0.35rem 0 0; font-size: 1.5rem; font-weight: 800; color: var(--pri); }
.problem-strong { margin: 2rem auto 0; max-width: 36rem; font-size: 1.12rem; font-weight: 700; color: var(--ink); }

/* ————— sections ————— */
.sect { position: relative; padding: 5.2rem 1.5rem 5.8rem; }
.sect-tint { background: var(--tint); }
.wide { max-width: 1160px; margin: 0 auto; position: relative; }
.split { display: grid; gap: 3.2rem; }
@media (min-width: 1024px) { .split { grid-template-columns: 1fr 1fr; align-items: center; } }

/* ————— "what your data looks like" ————— */
.center-k { display: flex; justify-content: center; }
.dgrid { display: grid; grid-template-columns: 1fr; gap: 1rem; margin-top: 2.6rem; }
@media (min-width: 640px) { .dgrid { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1024px) { .dgrid { grid-template-columns: repeat(4, 1fr); } }
.dcard { background: #fff; border: 1px solid var(--ring); border-radius: 18px; padding: 1.35rem 1.35rem 1.3rem; box-shadow: 0 14px 34px rgba(15, 23, 42, 0.06); transition: transform 0.2s ease, box-shadow 0.2s ease; }
.dcard:hover { transform: translateY(-4px); box-shadow: 0 22px 46px rgba(15, 23, 42, 0.1); }
.dcard-name { margin: 0; font-size: 0.88rem; font-weight: 700; color: var(--mut); }
.dcard-big { margin: 0.55rem 0 0; font-size: 1.75rem; font-weight: 800; letter-spacing: -0.02em; }
.dcard-big span { font-size: 0.78rem; font-weight: 600; color: var(--mut); letter-spacing: 0; }
.dcard-rev { margin: 0.15rem 0 0; font-size: 0.98rem; font-weight: 700; }
.roi { display: inline-flex; align-items: center; margin-top: 0.8rem; font-size: 0.8rem; font-weight: 800; padding: 0.28rem 0.75rem; border-radius: 999px; }
.roi-up { background: var(--mint-soft); color: #059669; }
.roi-dn { background: #fee2e2; color: #dc2626; }
.punch { margin: 2.4rem auto 0; max-width: 40rem; text-align: center; font-size: 1.15rem; font-weight: 700; }
.punch b { color: var(--pri); }

/* ————— feature cards ————— */
.feats { display: grid; gap: 1.3rem; margin-top: 3rem; }
@media (min-width: 860px) { .feats { grid-template-columns: repeat(3, 1fr); } }
.feat {
  background: #fff;
  border: 1px solid var(--ring);
  border-radius: 20px;
  padding: 1.9rem 1.7rem 2rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.feat:hover { transform: translateY(-5px); box-shadow: 0 22px 46px rgba(15, 23, 42, 0.09); }
.feat-ico { display: inline-flex; align-items: center; justify-content: center; width: 54px; height: 54px; border-radius: 999px; margin-bottom: 1.15rem; }
.feat-ico svg { width: 25px; height: 25px; }
.ico-i { background: var(--pri-soft); color: var(--pri); }
.ico-s { background: var(--sky-soft); color: #0284c7; }
.ico-a { background: var(--amber-soft); color: #d97706; }
.feat h3 { margin: 0 0 0.5rem; font-size: 1.12rem; font-weight: 800; letter-spacing: -0.01em; }
.feat p { margin: 0; color: var(--mut); font-size: 0.95rem; }

/* ————— steps ————— */
.steps { display: grid; gap: 2.2rem; margin-top: 3rem; }
@media (min-width: 900px) { .steps { grid-template-columns: repeat(4, 1fr); gap: 1.9rem; } }
.step-n { margin: 0 0 0.55rem; font-weight: 800; color: var(--pri); font-size: 0.95rem; letter-spacing: 0.06em; }
.step h3 { margin: 0 0 0.45rem; font-size: 1.08rem; font-weight: 800; letter-spacing: -0.01em; }
.step-text { margin: 0; color: var(--mut); font-size: 0.93rem; max-width: 17rem; }

/* ————— analytics ————— */
.checks { list-style: none; margin: 1.5rem 0 0; padding: 0; display: grid; gap: 0.85rem; }
.checks li { display: flex; align-items: flex-start; gap: 0.75rem; font-size: 1.02rem; color: var(--ink); }
.chk { display: inline-flex; align-items: center; justify-content: center; width: 24px; height: 24px; border-radius: 999px; background: var(--mint-soft); color: #059669; flex-shrink: 0; margin-top: 0.05rem; }
.chk svg { width: 13px; height: 13px; }
.donut-row { display: flex; align-items: center; gap: 1.5rem; padding: 0.5rem 0 0.3rem; }
.donut { position: relative; width: 132px; height: 132px; border-radius: 999px; flex-shrink: 0; }
.donut-hole {
  position: absolute;
  inset: 21px;
  border-radius: 999px;
  background: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 0.58rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--mut);
  font-weight: 600;
}
.donut-hole b { font-size: 1.1rem; letter-spacing: 0; color: var(--ink); }
.donut-legend { display: grid; gap: 0.5rem; flex: 1; }
.donut-legend p { display: flex; align-items: center; gap: 0.55rem; margin: 0; font-size: 0.88rem; color: var(--ink); font-weight: 600; }
.donut-legend i { width: 9px; height: 9px; border-radius: 3px; flex-shrink: 0; }
.donut-legend b { margin-left: auto; font-variant-numeric: tabular-nums; }
.vkpis { display: grid; grid-template-columns: 1fr 1fr; gap: 0.7rem; margin-top: 1rem; }
.vkpi { background: #f8fafc; border: 1px solid var(--ring); border-radius: 12px; padding: 0.7rem 0.85rem; }
.vkpi .vbig { font-size: 1rem; }
@media (max-width: 600px) {
  .donut-row { flex-direction: column; align-items: center; gap: 1.2rem; }
  .donut-legend { width: 100%; }
  .vkpis { grid-template-columns: 1fr; }
}

/* ————— compare ————— */
.compare { display: grid; gap: 1.3rem; margin-top: 3rem; }
@media (min-width: 900px) { .compare { grid-template-columns: 1fr 1fr; } }
.cmp { border-radius: 20px; padding: 1.9rem 1.8rem; }
.cmp h3 { margin: 0 0 1.1rem; font-size: 1.2rem; font-weight: 800; letter-spacing: -0.01em; }
.cmp-row { display: flex; align-items: flex-start; gap: 0.7rem; margin: 0.8rem 0 0; font-size: 0.97rem; }
.cmp-row .x, .cmp-row .v { display: inline-flex; align-items: center; justify-content: center; width: 22px; height: 22px; border-radius: 999px; flex-shrink: 0; margin-top: 0.05rem; }
.cmp-row svg { width: 12px; height: 12px; }
.cmp-old { background: #f8fafc; border: 1.5px dashed #cbd5e1; color: var(--mut); }
.cmp-old h3 { color: var(--mut); }
.cmp-old .x { background: #fee2e2; color: #dc2626; }
.cmp-old .v { background: var(--mint-soft); color: #059669; }
.motto { margin: 2.6rem auto 0; max-width: 44rem; text-align: center; font-size: clamp(1.25rem, 2.4vw, 1.6rem); font-weight: 800; letter-spacing: -0.015em; }
.motto b { color: var(--pri); }
.cmp-new { background: #fff; border: 1.5px solid var(--pri); box-shadow: 0 24px 55px rgba(99, 102, 241, 0.16); color: var(--ink); }
.cmp-new h3 { color: var(--pri); }
.cmp-new .v { background: var(--mint-soft); color: #059669; }

/* ————— mid CTA band ————— */
.midcta-sect { padding: 4.5rem 1.5rem; }
.midcta {
  position: relative;
  overflow: clip;
  border-radius: 24px;
  background: linear-gradient(120deg, #4f46e5 0%, var(--pri) 58%, #818cf8 100%);
  padding: 2.6rem clamp(1.5rem, 4vw, 3.2rem);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.4rem 2rem;
  box-shadow: 0 24px 60px rgba(99, 102, 241, 0.28);
}
.midcta-copy { position: relative; z-index: 1; flex: 1; min-width: 15rem; }
.midcta .h2 { color: #fff; text-align: left; font-size: clamp(1.45rem, 2.6vw, 2.1rem); }
.midcta-copy p { margin: 0.65rem 0 0; color: rgba(255, 255, 255, 0.85); max-width: 36rem; }
.midcta-btn { position: relative; z-index: 1; width: auto; margin-top: 0; flex-shrink: 0; }

/* ————— contact band ————— */
.sect-cta { padding-bottom: 5rem; }
.cta-band {
  position: relative;
  overflow: clip;
  border-radius: 28px;
  background: linear-gradient(135deg, #4f46e5 0%, var(--pri) 55%, #818cf8 100%);
  padding: 3.4rem clamp(1.4rem, 5vw, 4rem) 3rem;
  box-shadow: 0 34px 80px rgba(99, 102, 241, 0.35);
}
.band-blob { position: absolute; border-radius: 999px; filter: blur(50px); opacity: 0.4; }
.band-blob-1 { width: 300px; height: 300px; background: #a5b4fc; top: -110px; right: -70px; }
.band-blob-2 { width: 240px; height: 240px; background: #4338ca; bottom: -100px; left: -60px; }
.band-sub { position: relative; margin: 0.9rem auto 0; max-width: 38rem; text-align: center; color: rgba(255, 255, 255, 0.85); font-size: 1.02rem; }
.form { position: relative; max-width: 620px; margin: 2.2rem auto 0; }
.form-grid { display: grid; gap: 1rem; }
@media (min-width: 640px) { .form-grid { grid-template-columns: 1fr 1fr; } }
.field { display: grid; gap: 0.4rem; text-align: left; }
.field span { font-size: 0.76rem; font-weight: 700; letter-spacing: 0.07em; text-transform: uppercase; color: rgba(255, 255, 255, 0.75); }
.field input {
  background: rgba(255, 255, 255, 0.14);
  border: 1.5px solid rgba(255, 255, 255, 0.25);
  border-radius: 12px;
  padding: 0.85rem 1rem;
  color: #fff;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.15s, background 0.15s;
}
.field input:focus { border-color: #fff; background: rgba(255, 255, 255, 0.22); }
.form-note { margin: 0.9rem 0 0; text-align: center; font-size: 0.8rem; color: rgba(255, 255, 255, 0.6); }
.form-done { position: relative; margin-top: 2.4rem; text-align: center; }
.form-done-title { margin: 0; font-size: 2rem; font-weight: 800; color: #fff; }
.form-done-text { margin: 0.6rem 0 0; color: rgba(255, 255, 255, 0.85); }

/* ————— footer ————— */
.foot { border-top: 1px solid var(--ring); background: #fff; }
.foot-grid { display: grid; gap: 1rem; padding: 2.6rem 1.5rem 3rem; }
@media (min-width: 900px) { .foot-grid { grid-template-columns: 1fr auto auto; align-items: center; gap: 2rem; } }
.foot-tag { margin: 0; color: var(--mut); font-size: 0.92rem; }
.foot-links { display: flex; flex-wrap: wrap; gap: 1.4rem; }
.foot-links a { color: var(--ink); font-size: 0.9rem; font-weight: 600; text-decoration: none; }
.foot-links a:hover { color: var(--pri); }
.foot-c { margin: 0; color: #94a3b8; font-size: 0.85rem; }

/* ————— scroll reveal ————— */
[data-reveal] { opacity: 0; transform: translateY(22px); transition: opacity 0.65s cubic-bezier(0.2, 0.7, 0.2, 1), transform 0.65s cubic-bezier(0.2, 0.7, 0.2, 1); }
[data-reveal].is-in { opacity: 1; transform: none; }
.feats .feat:nth-child(2) { transition-delay: 0.08s; }
.feats .feat:nth-child(3) { transition-delay: 0.16s; }
.steps .step:nth-child(2) { transition-delay: 0.08s; }
.steps .step:nth-child(3) { transition-delay: 0.16s; }
.steps .step:nth-child(4) { transition-delay: 0.24s; }
.compare .cmp:nth-child(2) { transition-delay: 0.1s; }

/* ————— reduced motion ————— */
@media (prefers-reduced-motion: reduce) {
  .anim, [data-reveal] { opacity: 1 !important; transform: none !important; animation: none !important; transition: none !important; }
  .vcard-main, .vcard-rev, .vcard-src, .vlive i { animation: none !important; }
}
</style>
