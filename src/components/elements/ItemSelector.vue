<script setup>
defineProps({
  id: {
    type: String,
    required: true,
  },
  selectedId: {
    type: String,
    required: true,
  },
  options: {
    type: Array,
    required: true,
  },
  classes: String,
})

defineEmits(['onSelect'])
</script>
<template>
  <div class="select-container" :class="classes">
    <select
      :id="id"
      @change.prevent="$emit('onSelect', $event.target.value)"
      class="select-box cursor-pointer"
      :value="selectedId"
    >
      <option v-for="option in options" :value="option.Id" :key="option.Id">
        {{ option.Label }}
      </option>
    </select>
    <div class="icon-container cursor-pointer">
      <i class="fa fa-caret-down"></i>
    </div>
  </div>
</template>

<style scoped>
.select-container {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 150px;
  height: 50px;
}
.select-container .icon-container {
  width: 50px;
  height: 50px;
  position: absolute;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.icon-container i {
  color: var(--clr-light-a0);
}

.select-box {
  border: none;
  appearance: none;
  padding: 10px;
  width: 100%;
  color: var(--clr-light-a0);
  background-color: var(--clr-surface-a10);
  font-size: 1rem;
  border: solid var(--clr-surface-a30) 1px;
  border-radius: 5px;
}
</style>
