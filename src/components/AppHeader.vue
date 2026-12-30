<script setup>
import { useSystemInfoStore } from '@/stores/systemInfoStore'
import SystemHealthNotice from './SystemHealthNotice.vue'

const systemInfoStore = useSystemInfoStore()
</script>
<template>
  <div class="flex pad-hv-20 width-full border-bottom align-center justify-space-between">
    <h1 class="lg light">{{ systemInfoStore.roomName }}</h1>
    <SystemHealthNotice />
  </div>
</template>
