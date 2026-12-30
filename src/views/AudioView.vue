<script setup>
import { useAudioStore } from '@/stores/audioStore'
import { useSystemInfoStore } from '@/stores/systemInfoStore'
import StatusCard from '@/components/cards/StatusCard.vue'
import OutputZonesCard from '@/components/cards/audio/OutputZonesCard.vue'
import AudioMicsCard from '@/components/cards/audio/AudioMicsCard.vue'
import AudioSummaryCard from '@/components/cards/AudioSummaryCard.vue'
import CardBase from '@/components/cards/CardBase.vue'

const audioStore = useAudioStore()
const systemInfoStore = useSystemInfoStore()

</script>
<template>
  <div class="flex width-100 gap-20 flex-column width-content-max">
    <div v-if="audioStore.activeBackupDsps.length > 0" class="flex flex-column pad-hv-20 gap-10 border border-round-5 height-content width-full justify-center align-center" style="border-color: var(--clr-alert-a0);color:var(--clr-alert-a0)">
      <I class="fa fa-triangle-exclamation lg"/>
      <span v-for="device in audioStore.activeBackupDsps" :key="device.Id">Audio DSP {{device.Label}} is active. Check the primary device.</span>
    </div>
    <StatusCard v-if="audioStore.nonAvrDsps.length > 0" header-title="DSP Status" :items="audioStore.nonAvrDsps" />
      <CardBase v-else headerTitle="DSP Status" headerIcon="fa fa-volume-up">
        <p class="flex align-center width-full justify-center">No DSP devices in the system. Audio control is managed through the AVR.</p>
      </CardBase>
    <StatusCard v-if="audioStore.existingBackups.length > 0" header-title="DSP Backup Status" :items="audioStore.backups" />
      <AudioSummaryCard v-if="systemInfoStore.isBaseline" />
      <div v-else class="flex flex-column gap-20">
        <OutputZonesCard />
        <AudioMicsCard />
      </div>
  </div>
</template>
