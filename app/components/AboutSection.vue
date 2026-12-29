<script setup lang="ts">
const { portraitImage, page } = useSiteContent()
const messages = [...page.about.paragraphs, 'حالا یه سؤال مهم… رژ قرمز یا نود؟']
const shades = [
  { label: 'قرمز', color: '#b52739', tip: 'پس بذار لب‌ها ستاره‌ی میکاپت باشن! کنارش یه خط چشم ظریف رو دوست دارم.' },
  { label: 'نود', color: '#c28a74', tip: 'نودِ هلویی یا رز؟ کنار رنگ طبیعی لبت امتحانشون می‌کنیم تا لب‌ها بی‌رنگ نشن.' },
  { label: 'هر دو', color: 'linear-gradient(120deg, #b52739 50%, #c28a74 50%)', tip: 'کی گفته باید یکی رو انتخاب کنیم؟ یه نودِ رُزی با کمی قرمز وسط لب چطوره؟' },
]
const choice = shallowRef<(typeof shades)[number]>()
const chat = ref<HTMLElement>()
const play = ref(0)
let observer: IntersectionObserver | undefined

function replay() {
  observer?.disconnect()
  choice.value = undefined
  play.value++
}

onMounted(() => {
  if (!chat.value || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) replay()
  }, { rootMargin: '0px 0px -15% 0px' })
  observer.observe(chat.value)
})
onUnmounted(() => observer?.disconnect())
</script>

<template>
  <section id="about" aria-labelledby="sara-name" class="site-wrap section-pad about">
    <div id="sara-message" ref="chat" class="chat" tabindex="-1">
      <div class="sender">
        <img :src="withBase(portraitImage?.src || '/profile-sara.webp')" alt="" width="58" height="58" loading="lazy">
        <div>
          <h2 id="sara-name">{{ page.about.title }}</h2>
          <p v-if="page.highlights.length">{{ page.highlights.join(' · ') }}</p>
        </div>
        <button type="button" class="replay" aria-label="نمایش دوباره پیام‌های سارا" title="نمایش دوباره" @click="replay">
          <SiteIcon name="replay" />
        </button>
      </div>
      <div :key="play" class="thread" :class="{ playing: play }">
        <div v-for="(text, i) in messages" :key="i" class="entry" :style="{ '--step': i }">
          <span class="typing" aria-hidden="true"><i /><i /><i /></span>
          <p class="bubble">
            {{ text }}
            <SiteIcon v-if="!i" name="heart" class="heart" />
          </p>
        </div>
        <div class="choices" role="group" :aria-label="messages.at(-1)" :style="{ '--step': messages.length }">
          <button v-for="shade in shades" :key="shade.label" type="button"
            :aria-pressed="choice === shade" @click="choice = shade">
            <span :style="{ background: shade.color }" />{{ shade.label }}
          </button>
        </div>
      </div>
      <div class="response" role="status">
        <p v-if="choice" :key="choice.label" class="bubble">
          {{ choice.tip }}
          <a href="#contact">مشاوره با سارا <SiteIcon name="arrow" /></a>
        </p>
      </div>
    </div>
    <InstagramProfile id="instagram" class="account" @about="replay" />
  </section>
</template>

<style scoped>
.about {
  display: flex;
  flex-direction: row-reverse;
  align-items: flex-start;
  justify-content: space-evenly;
  gap: clamp(2.5rem, 7vw, 7rem);
  max-width: 1160px;
}
.account { flex: 0 0 42%; }
.chat { margin-top: 2.25rem; width: 100%; max-width: 32rem; min-width: 0; overflow-wrap: anywhere; scroll-margin-top: 2rem; }
.sender { display: flex; align-items: center; gap: .9rem; margin-bottom: 1.65rem; }
.sender img { width: 3.6rem; aspect-ratio: 1; object-fit: cover; object-position: 50% 30%; border-radius: 50%; }
.sender h2 { font-size: 1.35rem; font-weight: 600; }
.sender p { color: var(--color-ink-muted); font-size: .86rem; line-height: 1.8; }
.replay { display: grid; place-items: center; margin-inline-start: auto; min-width: 44px; height: 44px; border-radius: 50%; color: var(--color-accent); }
.replay:hover { background: var(--color-sand); }
.replay svg { width: 20px; transition: transform .45s; }
.replay:hover svg { transform: rotate(-45deg); }
.thread { display: flex; flex-direction: column; align-items: flex-start; gap: .6rem; }
.entry { position: relative; max-width: 90%; }
.bubble {
  background: var(--color-sand);
  width: fit-content;
  border-radius: 1.45rem .42rem 1.45rem 1.45rem;
  padding: .7rem 1.2rem;
  line-height: 2;
  text-wrap: pretty;
}
.entry:first-child .bubble { border-start-start-radius: 1.45rem; }
.heart { display: inline-block; margin-inline-start: .35rem; width: 1.12em; color: var(--color-accent); fill: currentColor; transform: rotate(12deg); }
.choices { display: flex; align-self: flex-end; justify-content: flex-end; gap: .5rem; flex-wrap: wrap; margin-top: .65rem; }
.choices button {
  display: inline-flex; align-items: center; gap: .55rem;
  border: 1px solid var(--color-stone-soft);
  border-radius: 2rem; padding: .5rem 1.1rem; min-height: 44px;
  font-size: .95rem; font-weight: 500; background: var(--color-white-soft);
  transition: background .25s, color .25s, border-color .25s;
}
.choices span { width: 1.1em; aspect-ratio: 1; border-radius: 50%; box-shadow: 0 0 0 1px white; }
.choices button:hover { border-color: var(--color-accent); }
.choices button[aria-pressed="true"] { background: var(--color-accent); color: white; border-color: var(--color-accent); outline-color: var(--color-accent); }
.response .bubble { max-width: 90%; margin-top: 1.25rem; animation: appear .42s ease-out both; }
.response a { display: flex; width: fit-content; align-items: center; gap: .6rem; margin-top: .5rem; color: var(--color-accent); font-weight: 600; font-size: .92rem; }
.response a:hover { text-decoration: underline; }
.response svg { width: 1.15rem; }
.typing { display: none; }
@media (prefers-reduced-motion: no-preference) {
  .playing > * { --delay: calc(var(--step) * .68s); }
  .playing .bubble { animation: appear .42s cubic-bezier(.16,.78,.26,1) calc(var(--delay) + .38s) backwards; }
  .playing .typing {
    position: absolute; inset: 0 0 auto auto; display: flex; align-items: center; gap: 4px;
    background: var(--color-sand); border-radius: 1.6rem; padding: 1.25rem; opacity: 0;
    animation: typing .38s var(--delay);
  }
  .typing i { width: 6px; height: 6px; background: var(--color-accent); border-radius: 50%; animation: dot .32s var(--delay); }
  .typing i:nth-child(2) { animation-delay: calc(var(--delay) + .06s); }
  .typing i:nth-child(3) { animation-delay: calc(var(--delay) + .12s); }
  .playing .choices { animation: appear .4s ease-out var(--delay) backwards; }
}
@keyframes typing { 0%, 100% { opacity: 0; } 20%, 85% { opacity: 1; } }
@keyframes dot { 50% { transform: translateY(-4px); } }
@keyframes appear { from { opacity: 0; transform: translateY(9px); pointer-events: none; } }
@media(max-width: 767px) {
  .about { flex-direction: column; align-items: center; }
  .chat { margin-top: 0; }
  .account { flex: none; }
  .sender { gap: .65rem; margin-bottom: 1.25rem; }
  .sender img { width: 3.1rem; }
  .sender h2 { font-size: 1.15rem; }
  .sender p { font-size: .76rem; }
  .bubble { padding: .6rem 1rem; font-size: .94rem; }
  .entry, .response .bubble { max-width: 95%; }
}
@media(max-width: 455px) {
  .choices { gap: .4rem; }
  .choices button { font-size: .86rem; padding-inline: clamp(.6rem, 3.5vw, .95rem); gap: .37rem; }
}
</style>
