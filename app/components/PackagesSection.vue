<script setup lang="ts">
const { buildWhatsAppUrl, hasWhatsApp } = useContact()
const packages = useSiteContent().page.packages

function packageWhatsAppUrl(title: string) {
  return buildWhatsAppUrl(`سلام سارا، درباره پکیج «${title}» پیام می‌دم.`)
}
</script>

<template>
  <section v-if="packages.items.length" id="packages" class="section-pad bg-sand">
    <div class="site-wrap services">
      <div>
        <p class="kicker" lang="en">Services</p>
        <h2 class="section-title">{{ packages.title }}</h2>
        <p v-if="packages.intro" class="mt-4 max-w-xs leading-8 text-ink-muted">{{ packages.intro }}</p>
      </div>
      <div>
        <a v-for="(pkg, i) in packages.items" :key="i"
          :href="hasWhatsApp ? packageWhatsAppUrl(pkg.title) : '#contact'"
          :target="hasWhatsApp ? '_blank' : undefined"
          :rel="hasWhatsApp ? 'noopener noreferrer' : undefined">
          <h3>{{ pkg.title }}</h3>
          <span>{{ pkg.price }}</span>
          <p>{{ pkg.description }}</p>
          <SiteIcon name="arrow" class="rotate-45" />
          <span class="sr-only">{{ hasWhatsApp ? 'مشاوره در واتساپ' : 'ارتباط با سارا' }}</span>
        </a>
        <p v-if="packages.extras" class="mt-6 text-sm leading-7 text-ink-muted">{{ packages.extras }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.services { display: grid; grid-template-columns: 1fr 2fr; gap: 5%; }
a {
  display: grid; grid-template-columns: 1fr auto auto; align-items: center;
  gap: .5rem 1.6rem; padding-block: 1.6rem; border-bottom: 1px solid var(--color-stone-soft);
}
a:first-child { border-top: 1px solid var(--color-stone-soft); }
h3 { font-size: 1.3rem; font-weight: 550; }
a p { grid-column: 1/3; line-height: 1.9; font-size: .92rem; color: var(--color-ink-muted); }
a span, svg, a:hover h3 { color: var(--color-accent); }
svg { grid-column: 3; grid-row: 1/3; transition: transform .3s; }
a:hover svg { transform: translateX(-5px); }
@media(max-width: 760px) {
  .services { grid-template-columns: 1fr; gap: 1.6rem; }
  a { gap: .6rem; font-size: .88rem; padding-block: 1.25rem; }
  h3 { font-size: 1rem; }
  a p { font-size: .82rem; }
  svg { width: 18px; }
}
</style>
