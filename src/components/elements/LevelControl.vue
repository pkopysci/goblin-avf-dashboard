<script setup>
import slider from 'vue3-slider'
import AppButton from './AppButton.vue'

const props = defineProps({
  channel: { Id: String, Level: Number, MuteState: Boolean },
  showMute: { type: Boolean, default: false },
  isMic: { type: Boolean, default: false },
})

const emits = defineEmits(['onMute', 'onLevel'])

const onMuteSelected = () => {
  emits('onMute', props.channel.Id, !props.channel.MuteState)
}

const onDragEnd = () => {
  emits('onLevel', { channelId: props.channel.Id, level: props.channel.Level })
}
</script>

<template>
  <div class="flex gap-15 align-center width-full">
    <slider
      v-model="channel.Level"
      color="var(--clr-primary-a30)"
      :min="0"
      :max="100"
      :handleScale="3"
      :alwaysShowHandle="true"
      :tooltip="true"
      @drag-end="onDragEnd"
    />
    <AppButton
      v-if="showMute"
      style="border: none; padding: 10px; width: 60px; height: 40px; background: none"
      @click="onMuteSelected"
    >
      <i
        v-if="isMic"
        class="fa lg"
        :class="channel.MuteState ? 'fa-microphone-slash alert' : 'fa-microphone'"
      ></i>
      <i v-else class="fa lg" :class="channel.MuteState ? 'fa-volume-mute alert' : 'fa-volume-up'"></i>
    </AppButton>
  </div>
</template>
