<script setup>
import { onMounted } from 'vue'
import { useAudioStore } from '@/stores/audioStore'
import { useVideoRoutingStore } from '@/stores/videoRoutingStore'
import { useDisplaysStore } from '@/stores/displaysStore'
import { useLightingStore } from '@/stores/lightingStore'
import { useVideoWallStore } from '@/stores/videoWallStore'
import { useCameraStore } from '@/stores/cameraStore'
import { useEndpointStore } from '@/stores/endpointStore'

import MainNav from './components/MainNav.vue'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'

const displaysStore = useDisplaysStore()
const videoStore = useVideoRoutingStore()
const audioStore = useAudioStore()
const lightingStore = useLightingStore()
const videoWallStore = useVideoWallStore()
const cameraStore = useCameraStore()
const endpointStore = useEndpointStore()


onMounted(() => {
  displaysStore.queryDisplays()
  videoStore.queryConfig()
  audioStore.queryConfig()
  lightingStore.queryConfig()
  videoWallStore.queryConfig()
  cameraStore.queryConfig()
  endpointStore.queryConfig()
})
</script>

<template>
  <div>
    <div class="wrapper">
      <MainNav />
      <main>
        <AppHeader />
        <div class="width-full height-full pad-hv-20 flex flex-column align-center">
          <router-view />
        </div>
      </main>
    </div>
    <AppFooter />
  </div>
</template>
