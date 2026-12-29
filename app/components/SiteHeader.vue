<script setup lang="ts">
const { hasInstagram, instagramUrl, instagramHandle } = useContact()
const { gallery, page } = useSiteContent()
const links = [
  { href: '#home', label: 'خانه' },
  ...(gallery.length ? [{ href: '#gallery', label: 'نمونه‌کارها' }] : []),
  ...(page.packages.items.length ? [{ href: '#packages', label: 'خدمات و تعرفه‌ها' }] : []),
  { href: '#about', label: 'درباره سارا' },
  { href: '#contact', label: 'تماس' },
]

const open = ref(false)
const toggle = ref<HTMLButtonElement>()
const active = ref('#home')

function closeWhenLeaving(event: FocusEvent) {
  if (event.currentTarget instanceof HTMLElement &&
      (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget))) {
    open.value = false
  }
}

function escapeMenu() {
  if (!open.value) return
  open.value = false
  toggle.value?.focus()
}

function updateSection() {
  const atBottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2
  active.value = atBottom ? '#contact' : links.filter(({ href }) =>
    (document.querySelector(href)?.getBoundingClientRect().top ?? Infinity) <= innerHeight * .35,
  ).at(-1)?.href ?? '#home'
}
onMounted(() => {
  updateSection()
  window.addEventListener('scroll', updateSection, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', updateSection))
</script>

<template>
  <a class="skip" href="#main">رفتن به محتوای اصلی</a>
  <header class="sticky top-0 z-40 bg-cream" @keydown.esc="escapeMenu"
    @focusout="closeWhenLeaving">
    <div class="site-wrap bar">
      <div @click="open = false"><SiteWordmark /></div>
      <button ref="toggle" type="button" class="toggle" :aria-expanded="open" aria-controls="menu"
        aria-label="منو" @click="open = !open">
        <SiteIcon :name="open ? 'close' : 'menu'" />
      </button>
      <nav id="menu" :class="{ open }" aria-label="منوی اصلی">
        <a v-for="link in links" :key="link.href" :href="link.href"
          :aria-current="active === link.href ? 'location' : undefined" @click="open = false">
          {{ link.label }}
        </a>
        <a v-if="hasInstagram" class="mobile-account" :href="instagramUrl" target="_blank"
          rel="noopener noreferrer" @click="open = false">
          <SiteIcon name="instagram" /> <bdi dir="ltr">@{{ instagramHandle }}</bdi>
        </a>
      </nav>
      <div class="actions">
        <InstagramProfile compact class="social" />
        <a class="pill" href="#contact" @click="open = false">
          مشاوره و رزرو <SiteIcon name="arrow" class="size-5 rotate-45" />
        </a>
      </div>
    </div>
  </header>
</template>

<style scoped>
.skip { position: fixed; top: -150px; background: white; z-index: 50; padding: 1rem; }
.skip:focus { top: 5px; }
.bar, nav, .actions { display: flex; align-items: center; }
.bar { justify-content: space-between; min-height: 85px; }
.actions { gap: 1.1rem; }
.mobile-account { display: none; }
nav { gap: clamp(1.2rem, 3vw, 3.25rem); }
nav a { position: relative; padding-block: .85rem; font-size: .96rem; }
nav a:hover, nav a[aria-current] { color: var(--color-accent); }
nav a[aria-current]::after {
  content: ""; position: absolute; bottom: 3px; right: 50%;
  width: 5px; height: 5px; border-radius: 50%; background: currentColor;
}
.toggle { display: none; }
@media (max-width: 960px) {
  .toggle { display: grid; place-items: center; width: 44px; height: 44px; margin-right: -10px; order: -1; }
  .actions .social, nav { display: none; }
  .mobile-account { display: flex; align-items: center; gap: .6rem; color: var(--color-accent); }
  nav.open {
    display: grid; position: absolute; top: 100%; inset-inline: 0; gap: 0;
    padding: 1rem 5%; background: var(--color-cream); box-shadow: 0 25px 35px #321f2114;
    max-height: 75dvh; overflow-y: auto;
  }
  nav a[aria-current]::after { display: none; }
  .bar { min-height: 68px; }
  .pill { font-size: .82rem; padding: .5rem 1rem; gap: .5rem; min-height: 42px; }
  .pill svg { width: 16px; }
}
@media(max-width: 370px) { .pill svg { display: none; } }
</style>
