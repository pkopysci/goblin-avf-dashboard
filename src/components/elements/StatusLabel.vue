<script setup>
defineProps({
  status: Boolean,
  onlineColor: {
    type: String,
    default: 'bg-ok',
  },
  offlineColor: {
    type: String,
    default: 'bg-alert',
  },
  positiveLabel: {
    type: String,
    default: 'Online',
  },
  negativeLabel: {
    type: String,
    default: 'Offline',
  },
})
</script>

<template>
  <div class="flex align-center gap-10">
    <div
      :class="status ? onlineColor : offlineColor"
      style="width: 15px; height: 15px; border-radius: 50%"
    ></div>
    {{ status ? positiveLabel : negativeLabel }}
  </div>
</template>
