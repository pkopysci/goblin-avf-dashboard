<script setup>
import { useVideoRoutingStore } from '@/stores/videoRoutingStore'
import CardBase from '../CardBase.vue'
import StatusLabel from '@/components/elements/StatusLabel.vue'

const videoRoutingStore = useVideoRoutingStore()
</script>

<template>
  <CardBase headerTitle="Video Source Info" headerIcon="fa fa-right-to-bracket">
    <table class="width-100">
      <thead class="strong">
        <tr>
          <th>ID</th>
          <th>Label</th>
          <th>Video Sync</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="input in videoRoutingStore.inputs" :key="input.Id">
          <td>{{ input.Id }}</td>
          <td>{{ input.Label }}</td>
          <td>
            <StatusLabel v-if="input.SupportsSync" :status="input.HasSync" positiveLabel="Has Sync" negativeLabel="No Sync" />
            <span v-else>Not Supported</span>
          </td>
        </tr>
      </tbody>
    </table>
  </CardBase>
</template>
