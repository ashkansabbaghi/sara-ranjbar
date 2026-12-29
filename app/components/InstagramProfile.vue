<script setup lang="ts">
const { hasInstagram, instagramHandle, instagramUrl } = useContact()
defineProps<{ compact?: boolean }>()
</script>

<template>
  <a v-if="hasInstagram" :href="instagramUrl" target="_blank" rel="noopener noreferrer"
    :class="compact ? 'mini' : 'profile'" :aria-label="compact ? 'اینستاگرام سارا رنجبر' : undefined">
    <span v-if="!compact" class="handle" dir="ltr">
      <SiteIcon name="instagram" />
      <bdi>{{ instagramHandle }}</bdi>
      <SiteIcon name="arrow" class="out" />
    </span>
    <span class="portrait">
      <img :src="withBase('/profile-sara.webp')" width="400" height="500" alt=""
        :loading="compact ? 'eager' : 'lazy'">
      <span v-if="compact" class="badge"><SiteIcon name="instagram" /></span>
      <template v-else>
        <SiteIcon name="star" class="spark" />
        <SiteIcon name="star" class="spark small" />
      </template>
    </span>
    <template v-if="!compact">
      <strong dir="ltr"><bdi lang="en">Sara Ranjbar</bdi> | <bdi dir="rtl">میکاپ آرتیست کرج</bdi></strong>
      <span class="bio">زیبایی، به سبک خودت</span>
      <span class="pill">مشاهده در اینستاگرام <SiteIcon name="arrow" class="size-5 rotate-45" /></span>
    </template>
  </a>
</template>

<style scoped>
.profile, .mini {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  color: var(--color-ink);
}
.profile {
  width: 100%;
  max-width: 27rem;
  padding: 1.25rem clamp(1rem, 2vw, 1.8rem) 1.65rem;
  border-radius: 1.5rem;
  border: 1px solid #e8d8d1;
  background: radial-gradient(ellipse at 50% 40%, #f9e6df, transparent 55%), var(--color-white-soft);
  box-shadow: 0 16px 55px -22px #6122332b;
  text-align: center;
}
.handle {
  display: flex;
  align-items: center;
  width: 100%;
  gap: .55rem;
  font: 600 .97rem/1.5 Arial, sans-serif;
  padding-bottom: 1rem;
  border-bottom: 1px solid #ecdfd9;
}
.handle bdi { overflow-wrap: anywhere; }
.handle svg { flex: none; }
.out { width: 19px; margin-left: auto; transform: rotate(135deg); color: var(--color-accent); }
.portrait {
  position: relative;
  display: block;
  --diameter: 44px;
  width: var(--diameter);
  height: var(--diameter);
  padding: 2px;
  border-radius: 50%;
  isolation: isolate;
}
.portrait::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background: conic-gradient(from 25deg, #a44395, #cf395d, #f49856, #fac264, #da405c, #a44395);
  transition: transform .85s cubic-bezier(.22,.7,.25,1);
}
.portrait img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 30%;
  border-radius: inherit;
  border: 2px solid white;
}
.mini { border-radius: 50%; }
.badge {
  position: absolute;
  bottom: -2px;
  right: -4px;
  border-radius: 50%;
  padding: 2px;
  background: var(--color-accent);
  color: white;
  border: 2px solid var(--color-cream);
}
.badge svg { width: 14px; height: 14px; stroke-width: 2; }
.profile .portrait {
  --diameter: clamp(8.5rem, 12vw, 10.25rem);
  margin: 2rem auto 1.25rem;
  padding: 3px;
}
.profile img { border-width: 5px; }
.spark { position: absolute; top: 10%; right: -13%; color: var(--color-accent); transition: transform .55s; }
.spark.small { top: 76%; left: -9%; right: auto; width: 14px; color: #b56851; }
strong { font-size: clamp(.94rem, 1.35vw, 1.1rem); line-height: 1.8; font-weight: 550; }
.bio { margin-top: .3rem; font-size: .94rem; color: var(--color-ink-muted); }
.pill { width: 100%; margin-top: 1.45rem; }
a:is(:hover, :focus-visible) .portrait::before { transform: rotate(200deg); }
a:is(:hover, :focus-visible) .spark { transform: scale(1.2) rotate(45deg); }
a:is(:hover, :focus-visible) .pill { background: #56202d; }
</style>
