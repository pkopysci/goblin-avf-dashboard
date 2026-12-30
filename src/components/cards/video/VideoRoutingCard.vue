<script setup>
import { useVideoRoutingStore } from '@/stores/videoRoutingStore'
import CardBase from '../CardBase.vue'
import ItemSelector from '@/components/elements/ItemSelector.vue'

const videoRoutingStore = useVideoRoutingStore()

const onSourceSelect = (destinationId, sourceId) => {
  videoRoutingStore.setVideoRoute(destinationId, sourceId)
}
</script>

<template>
  <CardBase headerTitle="Video Routing" header-icon="fa fa-shuffle" style="width: 100%">
    <table class="width-100">
      <thead class="strong">
        <tr>
          <th>Destination</th>
          <th>Source Selection</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="destination in videoRoutingStore.outputs" :key="destination.Id">
          <td>{{ destination.Label }}</td>
          <td>
            <ItemSelector
              :id="destination.Id"
              :options="videoRoutingStore.inputs"
              :selectedId="destination.CurrentSourceId"
              @onSelect="onSourceSelect(destination.Id, $event)"
            ></ItemSelector>
          </td>
        </tr>
      </tbody>
    </table>
  </CardBase>
</template>
