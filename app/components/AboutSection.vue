<script setup lang="ts">
const { portraitImage, page, heroImage, gallery } = useSiteContent()
const about = page.about
const image = portraitImage || (heroImage || gallery.length ? { src: '/brushes-small.webp', width: 900, height: 600 } : null)
</script>

<template>
  <section id="about" class="site-wrap section-pad md:flex md:items-center md:justify-evenly md:gap-16">
    <img v-if="image" :src="withBase(image.src)" :width="image.width" :height="image.height"
      :alt="portraitImage ? 'سارا رنجبر' : ''" loading="lazy"
      class="mb-9 aspect-[5/4] w-full rounded-md object-cover md:mb-0 md:aspect-[4/5] md:w-2/5 md:max-w-md">
    <div class="max-w-xl">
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
