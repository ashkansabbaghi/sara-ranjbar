<script setup lang="ts">
defineProps<{ name: 'arrow' | 'instagram' | 'menu' | 'close' | 'plus' | 'star' | 'phone' | 'whatsapp' | 'brush' | 'message' | 'calendar' | 'heart' | 'replay' }>()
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
    <g v-else-if="name === 'brush'">
      <path d="M12 9c.3-2.7 2-5.7 4.7-7.3 2.8 1.1 4.4 2.7 5.6 5.6-1.6 2.7-4.6 4.4-7.3 4.7zM12 9l-2.8 2.8 3 3L15 12m-5.8-.2-7 8a1.4 1.4 0 0 0 2 2l8-7" />
      <path d="M5 3v5M2.5 5.5h5M19 16v5m-2.5-2.5h5" />
    </g>
    <g v-else-if="name === 'message'">
      <path d="M5 17a9 9 0 1 1 4 3l-5 1z" />
      <path d="M12 15.5 8.6 12a2.3 2.3 0 0 1 3.4-3 2.3 2.3 0 0 1 3.4 3Z" />
    </g>
    <g v-else-if="name === 'calendar'">
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M7.5 3v4m9-4v4M3 10h18m-12 5 2 2 4-4" />
    </g>
    <path v-else-if="name === 'heart'" d="M12 20.5 4 13a5.6 5.6 0 1 1 8-7.5A5.6 5.6 0 1 1 20 13Z" />
    <path v-else-if="name === 'replay'" d="M4 10a8 8 0 1 1 1 6M4 4v6h6" />
    <path v-else-if="name === 'phone'" d="M5 3c-3 1-2 7 3 13s11 6 13 3l-1-4-5-1-2 2c-2-1-4-3-5-6l2-2-2-5z" />
    <g v-else>
      <path d="M4 17a9.5 9.5 0 1 1 3.5 3.4l-5 1.1z" />
      <path d="M8 7c-2 2 0 5 2 7s5 4 7 2l.2-1.6-3-1.4-1.1 1.2a8 8 0 0 1-3.4-3.4L11 9.5 9.5 7z" fill="currentColor" stroke="none" />
    </g>
  </svg>
</template>
