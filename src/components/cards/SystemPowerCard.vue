<script setup>
import { useSystemInfoStore } from '@/stores/systemInfoStore'
import ToggleButton from '../elements/ToggleButton.vue'
import CardBase from './CardBase.vue'

const systemInfoStore = useSystemInfoStore()
</script>

<template>
  <CardBase headerIcon="fa fa-bolt" headerTitle="System Power">
    <div class="flex width-100 justify-space-between">
      <span>Set Status</span>
      <ToggleButton
        :is-on="systemInfoStore.powerStatus"
        @on-toggle="systemInfoStore.setPowerStatus(!systemInfoStore.powerStatus)"
      />
    </div>
    <p>The AV system is {{ systemInfoStore.powerStatus ? 'in use.' : 'not in use.' }}</p>
  </CardBase>
</template>
