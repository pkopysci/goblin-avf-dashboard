<script setup>
defineProps({
  checked: Boolean,
  disabled: Boolean,
  id: String,
  name: String,
  value: String,
  onChange: Function,
})
</script>
<template>
  <input type="checkbox" />
</template>
