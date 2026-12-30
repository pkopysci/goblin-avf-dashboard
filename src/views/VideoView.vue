<script setup>
import { useVideoRoutingStore } from '@/stores/videoRoutingStore'
import { useSystemInfoStore } from '@/stores/systemInfoStore'
import StatusCard from '@/components/cards/StatusCard.vue'
import VideoRoutingCard from '@/components/cards/video/VideoRoutingCard.vue'
import GlobalSettingsCard from '@/components/cards/video/GlobalSettingsCard.vue'
import DisplayControlCard from '@/components/cards/video/DisplayControlCard.vue'
import VideoInputStatusCard from '@/components/cards/video/VideoInputStatusCard.vue'

const videoRoutingStore = useVideoRoutingStore()
const systemInfoStore = useSystemInfoStore()
</script>

<template>
  <div class="flex flex-column width-100 gap-20 width-content-max">
    <StatusCard header-title="AVR Status" :items="videoRoutingStore.avrs.concat(videoRoutingStore.AvIpEndpoints)" />

    <DisplayControlCard id="display-control" />
    <VideoInputStatusCard />
    <div class="flex width-100 flex gap-20" id="video-routing">
      <VideoRoutingCard />
      <GlobalSettingsCard v-if="systemInfoStore.isBaseline" />
    </div>
  </div>
</template>
