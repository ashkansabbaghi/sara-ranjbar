<script setup lang="ts">
const { gallery } = useSiteContent()
type Filter = 'all' | GalleryCategory
const filter = ref<Filter>('all')
const filters: Filter[] = ['all', ...GALLERY_CATEGORIES.filter(c => gallery.some(item => item.category === c))]
const visible = computed(() =>
  filter.value === 'all' ? gallery : gallery.filter(item => item.category === filter.value),
)

const featured = computed(() => visible.value.length === 1 ? visible.value[0] : null)
const dialog = ref<HTMLDialogElement>()
const current = ref<number | null>(null)
const active = computed(() => current.value === null ? null : visible.value[current.value])

async function open(index: number) {
  current.value = index
  await nextTick()
  dialog.value?.showModal()
}
function step(delta: number) {
  if (current.value === null) return
  const count = visible.value.length
  current.value = (current.value + delta + count) % count
}
const swipe = useSwipe(step)
function altFor(item: GalleryImage) {
  return item.caption || `میکاپ ${CATEGORY_LABELS[item.category]}`
}
</script>

<template>
  <section v-if="gallery.length" id="gallery" class="site-wrap">
    <div class="heading">
      <div>
        <p class="kicker" lang="en">Portfolio</p>
        <h2 class="section-title">نمونه‌کارها</h2>
      </div>
      <div v-if="filters.length > 2" class="filters" role="group" aria-label="دسته‌بندی نمونه‌کارها">
        <button v-for="key in filters" :key="key" type="button" :aria-pressed="filter === key"
          @click="filter = key">
          {{ key === 'all' ? 'همه' : CATEGORY_LABELS[key] }}
        </button>
      </div>
    </div>

    <div :key="filter" class="photos" :class="{ single: visible.length === 1, pair: visible.length === 2 }">
      <button v-for="(item, i) in visible" :key="item.id" class="photo" type="button"
        :style="{ animationDelay: Math.min(i, 3) * 55 + 'ms' }"
        :aria-label="`نمایش بزرگ ${altFor(item)}`" @click="open(i)">
        <picture>
          <source v-if="!featured" media="(max-width: 520px), (max-resolution: 1dppx)"
            :srcset="withBase(item.src.replace('/uploads/', '/uploads/thumbs/'))">
          <img :src="withBase(item.src)" :width="item.width" :height="item.height" alt="" loading="lazy">
        </picture>
        <span class="caption">{{ altFor(item) }} <SiteIcon name="plus" /></span>
      </button>
      <div v-if="featured" class="feature-copy">
        <p class="flex items-center gap-2 text-sm text-accent">
          <SiteIcon name="star" class="size-4" /> {{ CATEGORY_LABELS[featured.category] }}
        </p>
        <h3 class="mt-4 text-3xl leading-relaxed">{{ altFor(featured) }}</h3>
        <a href="#contact" class="pill mt-8">مشاوره و رزرو <SiteIcon name="arrow" /></a>
      </div>
    </div>
    <p class="sr-only" role="status">{{ visible.length.toLocaleString('fa-IR') }} تصویر</p>

    <dialog ref="dialog" aria-label="نمایش بزرگ نمونه‌کار" @close="current = null"
      @keydown.left.prevent="step(1)" @keydown.right.prevent="step(-1)" @click.self="dialog?.close()">
      <template v-if="active && current !== null">
        <button type="button" class="circle-control close" aria-label="بستن" autofocus @click="dialog?.close()">
          <SiteIcon name="close" />
        </button>
        <img :key="active.id" :src="withBase(active.src)" :width="active.width" :height="active.height"
          :alt="altFor(active)" v-on="swipe">
        <div class="viewer">
          <button v-if="visible.length > 1" type="button" class="circle-control" aria-label="قبلی" @click="step(-1)">
            <SiteIcon name="arrow" class="rotate-180" />
          </button>
          <div aria-live="polite">
            <p>{{ altFor(active) }}</p>
            <p v-if="visible.length > 1" class="mt-1 text-xs">
              {{ (current + 1).toLocaleString('fa-IR') }} از {{ visible.length.toLocaleString('fa-IR') }}
            </p>
          </div>
          <button v-if="visible.length > 1" type="button" class="circle-control" aria-label="بعدی" @click="step(1)">
            <SiteIcon name="arrow" />
          </button>
        </div>
      </template>
    </dialog>
  </section>
</template>

<style scoped>
#gallery { padding-block: clamp(2.4rem, 3.8vw, 4rem) clamp(3rem, 6vw, 6rem); }
.heading, .filters, .caption, .viewer { display: flex; align-items: center; justify-content: space-between; }
.heading { align-items: flex-end; gap: 1rem; flex-wrap: wrap; margin-bottom: 1.65rem; }
.filters { gap: clamp(1.5rem, 3vw, 3rem); color: var(--color-ink-muted); }
.filters button { position: relative; min-height: 44px; min-width: 2rem; }
.filters button::after {
  content: ""; height: 2px; position: absolute; inset: auto 0 0;
  background: currentColor; transform: scaleX(0); transition: transform .3s;
}
.filters button:is(:hover, [aria-pressed=true]) { color: var(--color-accent); }
.filters button[aria-pressed=true]::after { transform: scaleX(1); }
.photos { display: grid; grid-template-columns: repeat(auto-fit, minmax(21%, 1fr)); gap: clamp(12px, 1.5vw, 26px); }
.photos.single {
  grid-template-columns: minmax(0, 26rem) minmax(0, 26rem);
  justify-content: center; align-items: center; gap: 8%;
}
@media(min-width: 761px) {
  .single .caption { justify-content: flex-end; font-size: 0; background: none; }
  .single .caption svg { background: #29161680; }
}
.photos.pair { max-width: 56rem; margin-inline: auto; }
.photo {
  position: relative; overflow: hidden; aspect-ratio: 4/5; background: var(--color-sand);
  border-radius: 6px; width: 100%; animation: unveil .55s both;
}
.photo picture { display: block; height: 100%; }
.photo img { object-fit: cover; width: 100%; height: 100%; transition: transform 1s cubic-bezier(.22,.65,.25,1); }
.photo:is(:hover, :focus-visible) img { transform: scale(1.055); }

@supports (animation-timeline: view()) {
  @keyframes reveal-photo {
    from { clip-path: inset(0 0 12%); scale: 1.045; }
    to { clip-path: inset(0); scale: 1; }
  }
  .photo img {
    animation: reveal-photo ease-out both;
    animation-timeline: view();
    animation-range: entry 0% entry 75%;
  }
}
.caption {
  overflow-wrap: anywhere;
  position: absolute; inset: auto 0 0; gap: .75rem; padding: 3.5rem 1.2rem 1.2rem; color: white;
  text-align: right; background: linear-gradient(transparent, #211111ac 65%, #211111cf);
}
.caption svg { flex: none; width: 34px; height: 34px; padding: 6px; border: 1px solid #fff9; border-radius: 50%; }
dialog {
  margin: auto; padding: 0; background: transparent; color: white; text-align: center;
  max-width: 100%; max-height: 100%; width: 100%; height: 100%;
}
dialog[open] { display: grid; place-content: safe center; gap: 1rem; justify-items: center; background: #1d1214; }
dialog img { width: auto; max-width: 96vw; max-height: 74dvh; object-fit: contain; touch-action: pan-y pinch-zoom; animation: unveil .35s ease; }
.close { position: fixed; top: 1rem; left: 1rem; z-index: 1; background: #1b101180; }
.viewer { gap: 1rem; width: min(90vw, 32rem); }
.viewer > div { margin: auto; }
.viewer button { flex-shrink: 0; }
@media (max-width: 760px) {
  .photos { grid-template-columns: repeat(2, 1fr); }
  .photos.single { grid-template-columns: 1fr; max-width: 25rem; margin-inline: auto; }
  .feature-copy { display: none; }
  .heading { margin-bottom: 1.25rem; gap: .65rem; }
  .filters { width: 100%; gap: .4rem; font-size: .9rem; }
  .caption { padding: 2.5rem .65rem .65rem; font-size: .76rem; }
  .caption { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
  .caption svg { display: none; }
}
</style>
