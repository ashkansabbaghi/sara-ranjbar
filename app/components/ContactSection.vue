<script setup lang="ts">
const {
  buildWhatsAppUrl, defaultConsultMessage, hasWhatsApp,
  hasInstagram, instagramUrl, hasPhone, phoneUrl, hasTelegram, telegramUrl,
} = useContact()
const contact = useSiteContent().page.contact
</script>

<template>
  <section id="contact" class="section-pad bg-accent text-cream">
    <div class="site-wrap flex flex-col items-center text-center">
      <SiteIcon name="star" class="mb-5 text-accent-soft" />
      <h2 class="section-title">{{ contact.title }}</h2>
      <p class="mt-4 max-w-xl text-balance leading-8">{{ contact.intro }}</p>
      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <a v-if="hasWhatsApp" :href="buildWhatsAppUrl(defaultConsultMessage)" target="_blank" rel="noopener noreferrer">
          <SiteIcon name="whatsapp" /> واتساپ
        </a>
        <a v-if="hasPhone" :href="phoneUrl"><SiteIcon name="phone" /> تماس تلفنی</a>
        <a v-if="hasInstagram" :href="instagramUrl" target="_blank" rel="noopener noreferrer">
          <SiteIcon name="instagram" /> اینستاگرام
        </a>
        <a v-if="hasTelegram" :href="telegramUrl" target="_blank" rel="noopener noreferrer">تلگرام</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
a {
  display: inline-flex; gap: .65rem; justify-content: center; align-items: center;
  border-radius: 2rem; border: 1px solid #ffffff85; padding: .8rem 1.5rem;
  transition: background .25s, color .25s;
}
a:hover, a:first-child { background: var(--color-cream); color: var(--color-accent); }
a:focus-visible { outline-color: white; }
@media(max-width: 580px) { a { width: min(100%, 20rem); } }
</style>
