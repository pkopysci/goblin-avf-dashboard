<script setup>
defineProps({
  classes: String,
})
</script>
<template>
  <button
    class="flex align-center justify-center pad-hv-20 border-round-5 border gap-10 bg-surface-a10 primary-a50 md cursor-pointer"
    :class="classes"
  >
    <slot></slot>
  </button>
</template>
