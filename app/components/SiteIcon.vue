<script setup lang="ts">
defineProps<{ name: 'arrow' | 'instagram' | 'menu' | 'close' | 'plus' | 'star' | 'phone' | 'whatsapp' }>()
</script>

<template>
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path v-if="name === 'arrow'" d="M21 12H3m7-7-7 7 7 7" />
    <g v-else-if="name === 'instagram'">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.5" cy="6.6" r="1.15" fill="currentColor" stroke="none" />
    </g>
    <path v-else-if="name === 'menu'" d="M2 8h20M2 16h20" />
    <path v-else-if="name === 'close'" d="M5 5l14 14m0-14L5 19" />
    <path v-else-if="name === 'plus'" d="M4 12h16M12 4v16" />
    <path v-else-if="name === 'star'" fill="currentColor" stroke="none" d="M12 0C11 9 10 11 1 12c9 1 10 3 11 12 1-9 2-11 11-12C14 11 13 9 12 0Z" />
    <path v-else-if="name === 'phone'" d="M5 3c-3 1-2 7 3 13s11 6 13 3l-1-4-5-1-2 2c-2-1-4-3-5-6l2-2-2-5z" />
    <g v-else>
      <path d="M4 17a9.5 9.5 0 1 1 3.5 3.4l-5 1.1z" />
      <path d="M8 7c-2 2 0 5 2 7s5 4 7 2l.2-1.6-3-1.4-1.1 1.2a8 8 0 0 1-3.4-3.4L11 9.5 9.5 7z" fill="currentColor" stroke="none" />
    </g>
  </svg>
</template>
