<script setup>
import AppButton from '../elements/AppButton.vue'

defineProps({
  headerIcon: String,
  headerTitle: String,
  buttonIcon: String,
  buttonLabel: String,
  onButtonClick: Function,
  showButton: { type: Boolean },
})
</script>

<template>
  <div class="flex flex-column pad-hv-20 bg-surface-a10 gap-20 border-round-5 height-content">
    <div class="flex justyfy-space-between width-full primary-a50 lg gap-20">
      <i v-if="headerIcon" :class="headerIcon"></i>
      <span v-if="headerTitle">{{ headerTitle }}</span>
    </div>
    <slot></slot>
    <div class="flex align-center justify-center">
      <AppButton v-if="showButton" @click="onButtonClick">
        <i v-if="buttonIcon" class="fa fa-circle-right"></i>
        <span v-if="buttonLabel">{{ buttonLabel }}</span>
      </AppButton>
    </div>
  </div>
</template>
