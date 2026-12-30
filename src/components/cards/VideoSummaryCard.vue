<script setup>
import { useRouter } from 'vue-router'
import { useVideoRoutingStore } from '@/stores/videoRoutingStore'
import CardBase from './CardBase.vue'
import ToggleButton from '../elements/ToggleButton.vue'

const router = useRouter()
const videoRoutingStore = useVideoRoutingStore()

const onGoToControls = () => {
  router.push({ path: '/videoControl' })
}
</script>
<template>
  <CardBase
    headerIcon="fa fa-video"
    headerTitle="Video Summary"
    button-label="Go to Controls"
    :show-button="true"
    @button-click="onGoToControls"
  >
    <span class="flex gap-10 width-100 justify-space-between"
      >Output Blank
      <ToggleButton
        :is-on="videoRoutingStore.globalBlank"
        @on-toggle="videoRoutingStore.setGloablBlank(!videoRoutingStore.globalBlank)"
    /></span>
    <span class="flex gap-10 width-100 justify-space-between">
      Output Freeze
      <ToggleButton
        :is-on="videoRoutingStore.globalFreeze"
        @on-toggle="videoRoutingStore.setGloablFreeze(!videoRoutingStore.globalFreeze)"
    /></span>
    <h2 class="lg">Routing Preview</h2>
    <table class="width-100">
      <thead class="strong">
        <tr>
          <th>Destination</th>
          <th>Routed Source</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="output in videoRoutingStore.firstFiveOutputs" :key="output.Id">
          <td>{{ output.Label }}</td>
          <td>{{ videoRoutingStore.getSource(output.CurrentSourceId).Label }}</td>
        </tr>
      </tbody>
    </table>
  </CardBase>
</template>
