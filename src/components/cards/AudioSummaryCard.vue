<script setup>
import { useRouter } from 'vue-router'
import { useAudioStore } from '@/stores/audioStore'
import LevelControl from '../elements/LevelControl.vue'
import CardBase from './CardBase.vue'

const props = defineProps({
  showRouteButton: { type: Boolean, default: false },
  routerLink: { type: String, default: '' },
})

const audioStore = useAudioStore()
const router = useRouter()

const onGoToControls = () => {
  router.push({ path: props.routerLink })
}

const onMicMute = (id, newState) => {
  audioStore.setInputMute(id, newState)
}

const onMicLevelChanged = (data) => {
  audioStore.setInputLevel(data.channelId, data.level)
}

const onOutputMute = (id, newState) => {
  audioStore.setOutputMute(id, newState)
}

const onOutputLevelChanged = (data) => {
  audioStore.setOutputLevel(data.channelId, data.level)
}
</script>

<template>
  <CardBase
    headerIcon="fa fa-volume-up"
    headerTitle="Audio Summary"
    button-label="Go to Controls"
    :show-button="showRouteButton"
    @button-click="onGoToControls"
  >
    <div class="flex width-100 gap-20">
      <div class="flex width-100 flex-column gap-20 align-center pad-h-50">
        <h2 class="light strong">Output Zones</h2>
        <span
          class="flex width-100 align-center"
          v-for="channel in audioStore.outputs"
          :key="channel.Id"
        >
          <h3 class="light" style="width: 20%">{{ channel.Label }}</h3>
          <LevelControl
            class="width-100"
            :channel="channel"
            :showMute="true"
            @onMute="onOutputMute"
            @onLevel="onOutputLevelChanged"
          />
        </span>
      </div>
      <div
        v-if="audioStore.microphones.length > 0"
        class="flex width-100 flex-column gap-20 pad-h-50 align-center"
        style="justify-content: flex-start"
      >
        <h2 class="light strong">Microphones</h2>
        <span
          class="flex width-100 align-center"
          v-for="channel in audioStore.microphones"
          :key="channel.Id"
        >
          <h3 class="light" style="width: 20%">{{ channel.Label }}</h3>
          <LevelControl
            class="width-100"
            :channel="channel"
            :showMute="true"
            :isMic="true"
            @onMute="onMicMute"
            @onLevel="onMicLevelChanged"
          />
        </span>
      </div>
      <div v-else class="flex width-100 flex-column gap-20 align-center pad-h-50">
        <h2 class="light strong">Microphones</h2>
        <span>No microphones in the system.</span>
      </div>
    </div>
  </CardBase>
</template>
