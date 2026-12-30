<script setup>
import { useVideoRoutingStore } from '@/stores/videoRoutingStore'
import ToggleButton from '@/components/elements/ToggleButton.vue'
import CardBase from '../CardBase.vue'

const videoRoutingStore = useVideoRoutingStore()
</script>

<template>
  <CardBase headerTitle="Global Settings" headerIcon="fa fa-globe" style="width: 100%">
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
  </CardBase>
</template>
