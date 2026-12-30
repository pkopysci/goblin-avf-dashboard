<script setup>
import { useAudioStore } from '@/stores/audioStore'
import CardBase from '@/components/cards/CardBase.vue'
import LevelControl from '@/components/elements/LevelControl.vue'

const audioStore = useAudioStore()
</script>
<template>
  <CardBase headerTitle="Microphones" header-icon="fa fa-microphone">
    <table class="width-100">
      <thead>
        <tr>
          <th>Name</th>
          <th>Audio Controls</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="mic in audioStore.microphones" :key="mic.Id">
          <td>{{ mic.Label }}</td>
          <td>
            <LevelControl
              style="max-width: 400px"
              :channel="mic"
              :showMute="true"
              :isMic="true"
              @onMute="audioStore.setInputMute(mic.Id, $event)"
              @onLevel="audioStore.setInputLevel(mic.Id, $event)"
            />
          </td>
        </tr>
      </tbody>
    </table>
  </CardBase>
</template>
