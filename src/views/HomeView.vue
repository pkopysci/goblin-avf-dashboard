<script setup>
import SystemPowerCard from '@/components/cards/SystemPowerCard.vue'
import DisplaySummaryCard from '@/components/cards/DisplaySummaryCard.vue'
import VideoSummaryCard from '@/components/cards/VideoSummaryCard.vue'
import AudioSummaryCard from '@/components/cards/AudioSummaryCard.vue'
import ConnectionListCard from '@/components/cards/ConnectionListCard.vue'
</script>

<template>
  <div class="flex width-100 gap-20 width-content-max">
    <div class="flex flex-column width-100 gap-20">
      <SystemPowerCard />
      <DisplaySummaryCard />
    </div>

    <div class="flex flex-column gap-20 width-100" style="max-width: 1280px">
      <VideoSummaryCard />
    </div>
  </div>

  <div class="flex flex-column gap-20 width-100" style="max-width: 1280px; margin-top: 20px">
    <AudioSummaryCard :show-route-button="true" router-link="/audioControl" />
  </div>

  <div class="flex flex-column gap-20 width-100" style="max-width: 1280px; margin-top: 20px">
    <ConnectionListCard />
  </div>
</template>
