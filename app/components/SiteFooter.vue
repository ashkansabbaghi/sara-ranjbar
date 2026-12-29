<script setup lang="ts">
const { tagline } = useSiteContent().page.footer
const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-wrap flex flex-wrap items-center justify-between gap-6 py-10">
    <SiteWordmark />
    <p class="max-w-md text-sm leading-7 text-ink-muted">© {{ year }} · {{ tagline }}</p>
    <a href="#home" aria-label="بازگشت به بالای صفحه" class="circle-control text-accent">
      <SiteIcon name="arrow" class="rotate-90" />
    </a>
  </footer>
</template>
