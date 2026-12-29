<script setup lang="ts">
const { page, heroImage, mobileCover, gallery } = useSiteContent()
const hero = page.hero
const slides = [
  ...(heroImage ? [{ ...heroImage, caption: 'میکاپ صورت' }] : []),
  ...gallery.filter(item => item.src !== heroImage?.src),
].slice(0, 3)
if (!slides.length) slides.push({ src: '/brushes.webp', width: 1536, height: 1024, caption: 'براش‌های میکاپ' })
const index = ref(0)
const slide = computed(() => slides[index.value]!)
function step(delta: number) {
  index.value = (index.value + delta + slides.length) % slides.length
}
const swipe = useSwipe(step)
const title = hero.title.split('، ')
const showWorks = gallery.length > 0
</script>

<template>
  <section class="hero" aria-label="معرفی">
    <div class="visual" v-on="swipe">
      <Transition name="fade">
        <picture :key="slide.src">
          <source v-if="index === 0" media="(max-width: 760px)"
            :srcset="withBase(mobileCover || '/brushes-small.webp')">
          <img :src="withBase(slide.src)" :width="slide.width" :height="slide.height"
            :class="{ portrait: slide.width < slide.height }" fetchpriority="high" :alt="slide.caption">
        </picture>
      </Transition>
      <div v-if="slides.length > 1" class="controls" role="group" aria-label="تصاویر منتخب">
        <button type="button" class="circle-control" aria-label="تصویر بعدی" @click="step(1)">
          <SiteIcon name="arrow" />
        </button>
        <button type="button" class="circle-control" aria-label="تصویر قبلی" @click="step(-1)">
          <SiteIcon name="arrow" class="rotate-180" />
        </button>
        <div class="counter" dir="ltr" aria-live="polite">
          0{{ index + 1 }}
          <span class="meter"><i :style="{ width: (index + 1) / slides.length * 100 + '%' }" /></span>
          0{{ slides.length }}
        </div>
      </div>
      <span v-if="hero.badge" class="badge">{{ hero.badge }}</span>
    </div>

    <div class="site-wrap">
      <div class="copy">
        <p class="eyebrow"><SiteIcon name="star" class="size-4" /> {{ hero.eyebrow }}</p>
        <h1 :class="{ long: hero.title.length > 27 }">
          <template v-if="title.length === 2 && hero.title.length <= 27">
            {{ title[0] }}،<br>
            <span>{{ title[1] }}
              <svg viewBox="0 0 230 20" fill="none" aria-hidden="true">
                <path d="M3 16C58 3 154 -2 224 11C162 5 80 7 3 16Z" fill="currentColor" />
                <path d="M47 16Q124 4 200 11" stroke="currentColor" />
              </svg>
            </span>
          </template>
          <template v-else>{{ hero.title }}</template>
        </h1>
        <p class="subtitle">{{ hero.subtitle }}</p>
        <div class="cta">
          <a class="pill" :href="showWorks ? '#gallery' : '#contact'">
            {{ showWorks ? 'مشاهده نمونه‌کارها' : 'مشاوره و رزرو' }}
            <SiteIcon name="arrow" />
          </a>
          <a v-if="page.packages.items.length" href="#packages" class="secondary">
            خدمات و تعرفه‌ها
            <SiteIcon name="arrow" class="size-4 -rotate-90" />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero { position: relative; isolation: isolate; background: #f7eae6; overflow: hidden; }
.visual { position: absolute; inset: 0 auto 0 0; width: 68%; z-index: -1; touch-action: pan-y pinch-zoom; }
.visual picture { position: absolute; inset: 0; }
.visual img {
  position: absolute; inset: 0 auto 0 0; width: 100%; height: 100%; object-fit: cover; object-position: 45% 45%;
  mask-image: linear-gradient(to right, black 62%, transparent 100%);
}
.visual img.portrait { object-position: center 42%; width: 78%; mask-image: linear-gradient(to right, black 68%, transparent); }
.fade-enter-active, .fade-leave-active { transition: opacity .65s ease, transform .8s ease; }
.fade-enter-from { opacity: 0; transform: scale(1.035); }
.fade-leave-to { opacity: 0; }
.controls, .counter { display: flex; align-items: center; }
.controls {
  position: absolute; bottom: 6%; left: 8.8%; direction: ltr; gap: .65rem; color: white;
  text-shadow: 0 1px 5px #321f21;
}
.circle-control { background: #28141852; border-color: #ffffffab; }
.circle-control:hover { background: var(--color-cream); }
.counter { margin-left: .8rem; gap: .9rem; font: 500 14px/1 Arial, sans-serif; letter-spacing: .08em; }
.meter { display: block; width: 92px; height: 2px; background: #ffffff66; box-shadow: 0 1px 3px #321f2140; }
.meter i { display: block; height: 100%; background: white; transition: width .5s ease; }
.badge {
  position: absolute; left: 9%; top: 6%; padding: .35rem .85rem; border-radius: 2rem;
  font-size: .73rem; color: white; background: #2415199c;
}
.site-wrap { pointer-events: none; }
.copy { pointer-events: auto; }
.copy {
  width: 46%; min-height: clamp(510px, 43vw, 735px); display: flex; flex-direction: column;
  align-items: flex-start; justify-content: center; padding: 3.5rem 2% 3.5rem 0;
}
.eyebrow, .cta, .secondary { display: flex; align-items: center; }
.eyebrow { color: var(--color-accent); font-weight: 500; gap: .7rem; font-size: clamp(.94rem, 1.2vw, 1.22rem); }
h1 {
  margin-block: 1.15rem; font-size: clamp(3.55rem, 5.55vw, 6rem); font-weight: 550;
  line-height: 1.32; text-wrap: balance;
}
h1.long { font-size: clamp(2.2rem, 3.6vw, 4.25rem); }
h1 span { color: var(--color-accent); position: relative; display: inline-block; }
h1 svg { position: absolute; width: 54%; left: -3%; bottom: -9%; color: #b97670; }
.subtitle { margin-top: .55rem; color: #594548; font-size: clamp(1rem, 1.27vw, 1.25rem); line-height: 2; }
.cta { gap: clamp(1rem, 2.4vw, 3rem); margin-top: 2rem; flex-wrap: wrap; }
.pill { min-height: 54px; padding-inline: 1.8rem; gap: 1.45rem; font-size: 1rem; }
.pill svg { transition: transform .3s; }
.pill:hover svg { transform: translateX(-4px); }
.secondary { gap: .5rem; min-height: 44px; font-size: .94rem; }
.secondary:hover { color: var(--color-accent); }
@media(max-width: 1000px) {
  h1 { font-size: 5.75vw; }
  .copy { width: 49%; padding-inline-start: 0; }
  .pill { font-size: .88rem; padding-inline: 1.1rem; gap: .6rem; }
  .secondary { font-size: .85rem; }
}
@media(max-width: 760px) {
  .visual { position: relative; width: 100%; height: clamp(270px, 86vw, 470px); }
  .visual img, .visual img.portrait {
    width: 100%; mask-image: linear-gradient(black 76%, transparent); object-position: 38% 40%;
  }
  .controls { left: 5%; bottom: 13%; gap: .35rem; }
  .counter { font-size: .75rem; gap: .6rem; margin-left: .3rem; }
  .meter { width: 34px; }
  .circle-control { width: 44px; min-height: 44px; }
  .badge { top: 5%; left: 5%; font-size: .65rem; }
  .copy { width: 100%; min-height: 0; align-items: center; text-align: center; padding: 0 0 2.2rem; }
  .eyebrow { font-size: .86rem; }
  h1, h1.long { font-size: clamp(1.95rem, 8.5vw, 3.4rem); margin-block: 1rem; line-height: 1.5; }
  h1 br { display: none; }
  h1 span { margin-right: .18em; }
  .subtitle { font-size: .95rem; max-width: 24rem; margin-top: 0; text-wrap: balance; }
  .cta { margin-top: 1.25rem; justify-content: center; gap: 1.3rem; }
  .pill { min-height: 48px; }
}
@media(max-width: 370px) {
  .counter { display: none; }
  .cta { gap: .7rem; }
  .secondary svg { display: none; }
}
</style>
