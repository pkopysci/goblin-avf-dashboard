<script setup>
import CardBase from './CardBase.vue'
import StatusLabel from '../elements/StatusLabel.vue'

defineProps({
  headerTitle: {
    type: String,
    default: 'Status',
  },
  headerIcon: {
    type: String,
    default: 'fa fa-server',
  },
  items: {
    type: Array,
    default: () => [{ Id: String, device: String, Label: String, IsOnline: Boolean }],
    requred: true,
  },
})
</script>
<template>
  <CardBase :headerTitle="headerTitle" :headerIcon="headerIcon">
    <div class="flex width-100 justfy-space-between">
      <table class="width-100">
        <thead>
          <tr>
            <th>Device</th>
            <th>Label</th>
            <th>Online Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="device in items" :key="device.Id">
            <td>{{ device.Model }}</td>
            <td>{{ device.Label }}</td>
            <td><StatusLabel :status="device.IsOnline" /></td>
          </tr>
        </tbody>
      </table>
    </div>
  </CardBase>
</template>
