<script setup lang="ts">
const { portraitImage, page } = useSiteContent()
// Leave a reading pause between each bubble and the next typing indicator.
let start = 0
const messages = page.about.paragraphs.map(text => {
  const typing = Math.min(1400, 400 + text.length * 12)
  const timing = { '--delay': start + 'ms', '--typing': typing + 'ms' }
  start += typing + Math.min(1400, 450 + text.length * 12)
  return { text, timing }
})

const chat = ref<HTMLElement>()
const play = ref(0)
let observer: IntersectionObserver | undefined

function replay() {
  observer?.disconnect()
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
        <button v-if="messages.length" type="button" class="replay" aria-label="نمایش دوباره پیام‌های سارا" title="نمایش دوباره" @click="replay">
          <SiteIcon name="replay" />
        </button>
      </div>
      <div :key="play" class="thread" :class="{ playing: play }">
        <div v-for="({ text, timing }, i) in messages" :key="i" class="entry" :style="timing">
          <span class="typing" aria-hidden="true"><i /><i /><i /></span>
          <p class="bubble" :class="{ heart: text === '❤️' }">{{ text }}</p>
        </div>
      </div>
    </div>
    <InstagramProfile id="instagram" class="account" @about="replay" />
  </section>
</template>

<style scoped>
.about {
  display: flex;
  flex-direction: row-reverse;
  align-items: center;
  justify-content: space-evenly;
  gap: clamp(2.5rem, 7vw, 7rem);
  max-width: 1160px;
}
.account { flex: 0 0 42%; }
.chat { width: 100%; max-width: 32rem; min-width: 0; overflow-wrap: anywhere; scroll-margin-top: 2rem; }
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
.bubble.heart { font-size: 1.65rem; line-height: 1.25; padding: .6rem .95rem; }
.typing { display: none; }
@media (prefers-reduced-motion: no-preference) {
  .playing .bubble { animation: appear .42s cubic-bezier(.16,.78,.26,1) calc(var(--delay) + var(--typing)) backwards; }
  .playing .typing {
    position: absolute; inset: 0 0 auto auto; display: flex; align-items: center; gap: 4px;
    background: var(--color-sand); border-radius: 1.6rem; padding: 1.25rem; opacity: 0;
    animation: typing var(--typing) var(--delay);
  }
  .typing i { width: 6px; height: 6px; background: var(--color-accent); border-radius: 50%; animation: dot .55s var(--delay) 3; }
  .typing i:nth-child(2) { animation-delay: calc(var(--delay) + .06s); }
  .typing i:nth-child(3) { animation-delay: calc(var(--delay) + .12s); }
}
@keyframes typing { 0%, 100% { opacity: 0; } 20%, 85% { opacity: 1; } }
@keyframes dot { 50% { transform: translateY(-4px); } }
@keyframes appear { from { opacity: 0; transform: translateY(9px); } }
@media(max-width: 767px) {
  .about { flex-direction: column; }
  .account { flex: none; }
  .sender { gap: .65rem; margin-bottom: 1.25rem; }
  .sender img { width: 3.1rem; }
  .sender h2 { font-size: 1.15rem; }
  .sender p { font-size: .76rem; }
  .bubble { padding: .6rem 1rem; font-size: .94rem; }
  .entry { max-width: 95%; }
}
</style>
