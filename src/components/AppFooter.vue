<script setup>
import { useSystemInfoStore } from '@/stores/systemInfoStore'
import logo from '@/assets/logo.png'

const systemInfoStore = useSystemInfoStore()
</script>
<template>
  <div
    class="flex flex-column pad-hv-20 width-full align-center justify-center bg-surface-a20 gap-10"
  >
    <ul class="flex gap-20 margin-top-20">
      <li v-for="item in systemInfoStore.supportedRoutes" :key="item.path">
        <router-link :to="item.path" class="text-link">{{ item.name }}</router-link>
      </li>
    </ul>
    <img :src="logo" class="logo" alt="company logo" />
  </div>
</template>
