<script setup>
import { watch } from 'vue'
import { useAudioStore } from '@/stores/audioStore'
import { useVideoRoutingStore } from '@/stores/videoRoutingStore'
import { useDisplaysStore } from '@/stores/displaysStore'
import { useCameraStore } from '@/stores/cameraStore'
import { useLightingStore } from '@/stores/lightingStore'
import { useVideoWallStore } from '@/stores/videoWallStore'
import { useSystemInfoStore } from '@/stores/systemInfoStore'
import { useEndpointStore } from '@/stores/endpointStore'

import CardBase from './CardBase.vue'
import StatusLabel from '../elements/StatusLabel.vue'

const audioStore = useAudioStore()
const videoStore = useVideoRoutingStore()
const displaysStore = useDisplaysStore()
const cameraStore = useCameraStore()
const lightingStore = useLightingStore()
const videoWallStore = useVideoWallStore()
const systemInfoStore = useSystemInfoStore()
const endpointStore = useEndpointStore()

watch(endpointStore.endpoints, (newEndpoints) => {
  console.log('Endpoints changed:', newEndpoints)
})
</script>

<template>
  <CardBase headerIcon="fa fa-server" headerTitle="Device Status">
    <table class="width-100">
      <thead class="strong">
        <tr>
          <th>Device</th>
          <th>Label</th>
          <th>Role</th>
          <th>Online Status</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="device in audioStore.nonAvrDsps" :key="device.Id">
          <td>{{ device.Model }}</td>
          <td>{{ device.Label }}</td>
          <td>Audio Control</td>
          <td><StatusLabel :status="device.IsOnline" /></td>
        </tr>

        <tr v-for="device in audioStore.existingBackups" :key="device.Id">
          <td>{{ device.Model }}</td>
          <td>{{ device.Label }}</td>
          <td>Audio Control Backup</td>
          <td><StatusLabel :status="device.RedundantDeviceOnline"/></td>
        </tr>

        <tr v-for="device in videoStore.avrs" :key="device.Id">
          <td>{{ device.Model }}</td>
          <td>{{ device.Label }}</td>
          <td>Video Routing</td>
          <td><StatusLabel :status="device.IsOnline" /></td>
        </tr>

        <tr v-for="device in displaysStore.displays" :key="device.Id">
          <td>{{ device.Model }}</td>
          <td>{{ device.Label }}</td>
          <td>Displays</td>
          <td><StatusLabel :status="device.IsOnline" /></td>
        </tr>

        <tr v-for="device in cameraStore.cameras" :key="device.Id">
          <td>{{ device.Model }}</td>
          <td>{{ device.Label }}</td>
          <td>Camera</td>
          <td><StatusLabel :status="device.IsOnline" /></td>
        </tr>

        <tr v-for="device in lightingStore.lightingControllers" :key="device.Id">
          <td>{{ device.Model }}</td>
          <td>{{ device.Label }}</td>
          <td>Lighting</td>
          <td><StatusLabel :status="device.IsOnline" /></td>
        </tr>

        <tr v-for="device in videoWallStore.videoWallControllers" :key="device.Id">
          <td>{{ device.Model }}</td>
          <td>{{ device.Label }}</td>
          <td>Video Wall</td>
          <td><StatusLabel :status="device.IsOnline" /></td>
        </tr>

        <tr v-for="device in systemInfoStore.monitoredUserInterfaces" :key="device.Id">
          <td>{{ device.Model }}</td>
          <td>{{ device.Label }}</td>
          <td>User Interface</td>
          <td><StatusLabel :status="device.IsOnline" /></td>
        </tr>

        <tr v-for="device in endpointStore.nonProcessorEndpoints" :key="device.Id">
          <td>{{ device.Model }}</td>
          <td>{{ device.Label }}</td>
          <td>I/O Expansion</td>
          <td><StatusLabel :status="device.IsOnline" /></td>
        </tr>

        <tr v-for="device in videoStore.AvIpEndpoints" :key="device.Id">
          <td>{{ device.Model }}</td>
          <td>{{ device.Id }}</td>
          <td>AvIp Endpoint</td>
          <td><StatusLabel :status="device.IsOnline" /></td>
        </tr>
      </tbody>
    </table>
  </CardBase>
</template>
