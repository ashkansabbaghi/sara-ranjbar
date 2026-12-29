<script setup lang="ts">
const { portraitImage, page } = useSiteContent()
const about = page.about
</script>

<template>
  <section id="about" class="site-wrap section-pad flex flex-col-reverse items-center justify-evenly gap-10 md:flex-row md:gap-12">
    <InstagramProfile id="instagram" class="account" />
    <div class="max-w-xl">
      <img v-if="portraitImage" :src="withBase(portraitImage.src)" :width="portraitImage.width"
        :height="portraitImage.height" alt="سارا رنجبر" loading="lazy"
        class="mb-6 aspect-[5/4] w-full rounded-md object-cover object-top">
      <p class="kicker" lang="en">About Sara</p>
      <h2 class="section-title">{{ about.title }}</h2>
      <p v-for="(text, i) in about.paragraphs" :key="i" class="mt-5 leading-9 text-ink-muted">{{ text }}</p>
      <ul v-if="page.highlights.length" class="mt-8 flex flex-wrap gap-x-6 gap-y-3">
        <li v-for="(item, i) in page.highlights" :key="i" class="flex items-center gap-2 text-sm text-accent">
          <SiteIcon name="star" class="size-3" />{{ item }}
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
@media(min-width: 768px) {
  .account { flex: 0 0 43%; }
}
</style>
