<script setup>
import { ref, watch } from 'vue'
import { useAudioStore } from '@/stores/audioStore'
import { useVideoRoutingStore } from '@/stores/videoRoutingStore'
import { useDisplaysStore } from '@/stores/displaysStore'
import { useCameraStore } from '@/stores/cameraStore'
import { useLightingStore } from '@/stores/lightingStore'
import { useVideoWallStore } from '@/stores/videoWallStore'
import { useSystemInfoStore } from '@/stores/systemInfoStore'

const displaysStore = useDisplaysStore()
const videoStore = useVideoRoutingStore()
const audioStore = useAudioStore()
const cameraStore = useCameraStore()
const lightingStore = useLightingStore()
const videoWallStore = useVideoWallStore()
const systemInfoStore = useSystemInfoStore()

const hasErrors = ref(false)

const evaluateErrors = () => {
  hasErrors.value = displaysStore.hasErrors ||
    videoStore.hasErrors ||
    audioStore.hasErrors ||
    cameraStore.hasErrors ||
    lightingStore.hasErrors ||
    videoWallStore.hasErrors ||
    systemInfoStore.hasErrors
}

// Watch for changes in the hasErrors properties of each store
watch(
  () => [
    displaysStore.hasErrors,
    videoStore.hasErrors,
    audioStore.hasErrors,
    cameraStore.hasErrors,
    lightingStore.hasErrors,
    videoWallStore.hasErrors,
    systemInfoStore.hasErrors,
  ],
  evaluateErrors,
  { immediate: true }
)


// const hasErrors = () => {

//   console.log('video store errors: ', videoStore.hasErrors)
//   console.log('audio store errors: ', audioStore.hasErrors)
//   console.log('displays store errors: ', displaysStore.hasErrors)
//   console.log('camera store errors: ', cameraStore.hasErrors)
//   console.log('lighting store errors: ', lightingStore.hasErrors)
//   console.log('video wall store errors: ', videoWallStore.hasErrors)
//   console.log('system info store errors: ', systemInfoStore.hasErrors)

//   return displaysStore.hasErrors ||
//     videoStore.hasErrors ||
//     audioStore.hasErrors ||
//     cameraStore.hasErrors ||
//     lightingStore.hasErrors ||
//     videoWallStore.hasErrors ||
//     systemInfoStore.hasErrors
// }
</script>
<template>
  <div v-show="hasErrors" class="flex gap-10 alert align-center height-full md">
    <i class="fa fa-exclamation-triangle"></i>
    <span>System Has Errors</span>
  </div>

  <div v-show="!hasErrors" class="flex gap-10 ok align-center height-full md">
    <i class="fa fa-check"></i>
    <span>All Devices Online</span>
  </div>
</template>
