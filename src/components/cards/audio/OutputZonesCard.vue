<script setup>
import { useAudioStore } from '@/stores/audioStore'
import CardBase from '@/components/cards/CardBase.vue'
import ItemSelector from '@/components/elements/ItemSelector.vue'
import LevelControl from '@/components/elements/LevelControl.vue'

const audioStore = useAudioStore()

const onSourceSelect = (destinationId, sourceId) => {
  audioStore.setAudioRoute(destinationId, sourceId)
}

const onOutputLevelChanged = (data) => {
  audioStore.setOutputLevel(data.channelId, data.level)
}

const onOutputMute = (id, newState) => {
  audioStore.setOutputMute(id, newState)
}
</script>

<template>
  <CardBase headerTitle="Output Zones" header-icon="fa fa-volume-up">
    <div class="flex width-100 justfy-space-between">
      <table class="width-100" style="table-layout: fixed">
        <thead>
          <tr>
            <th>Name</th>
            <th>Audio Controls</th>
            <th style="text-align: center">Routing</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="destination in audioStore.outputs" :key="destination.Id">
            <td>{{ destination.Label }}</td>
            <td>
              <LevelControl
                :channel="destination"
                :showMute="true"
                @onMute="onOutputMute"
                @onLevel="onOutputLevelChanged"
              />
            </td>
            <td class="flex justify-center">
              <ItemSelector
                :id="destination.Id"
                :options="audioStore.routableInputs"
                :selectedId="destination.RoutedInput"
                @onSelect="onSourceSelect(destination.Id, $event)"
              />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </CardBase>
</template>
