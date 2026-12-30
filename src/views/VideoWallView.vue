<script setup>
import { useVideoWallStore } from '@/stores/videoWallStore'
import StatusCard from '@/components/cards/StatusCard.vue'
import CardBase from '@/components/cards/CardBase.vue'
import ItemSelector from '@/components/elements/ItemSelector.vue'

const videoWallStore = useVideoWallStore()

const onLayoutSelect = (wallId, canvasId, layoutId) => {
  videoWallStore.setLayout(wallId, canvasId, layoutId)
}

const onSourceSelect = (wallId, canvasId, cellId, sourceId) => {
  videoWallStore.setCellSource(wallId, canvasId, cellId, sourceId)
}
</script>

<template>
  <div class="flex width-100 gap-20 flex-column width-content-max">
    <StatusCard
      header-title="Controllers"
      header-icon="fa fa-server"
      :items="videoWallStore.videoWallControllers"
    />

    <CardBase
      v-for="canvas in videoWallStore.allCanvases"
      :key="canvas.Id"
      :headerTitle="canvas.Label"
    >
      <span class="flex gap-10"
        ><h4 class="strong light">Controller:</h4>
        {{ videoWallStore.getController(canvas.ControllerId).Label }}</span
      >
      <span class="flex align-center gap-20"
        >Selected Layout:
        <ItemSelector
          :id="canvas.Id"
          :options="canvas.Layouts"
          :selectedId="canvas.ActiveLayout"
          @onSelect="onLayoutSelect(canvas.ControllerId, canvas.Id, $event)"
        ></ItemSelector
      ></span>
      <div
        class="layout-controls"
        :style="{
          gridTemplateRows: 'repeat(' + videoWallStore.getActiveLayout(canvas.Id).Height + ', 1fr)',
          gridTemplateColumns:
            'repeat(' + videoWallStore.getActiveLayout(canvas.Id).Width + ', 1fr)',
        }"
      >
        <div
          class="border gap-10 pad-hv-20 flex flex-column align-center justify-center"
          v-for="cell in videoWallStore.getActiveLayout(canvas.Id).Cells"
          :key="cell.Id"
          :style="{
            gridRowStart: cell.YPosition,
            gridRowEnd: cell.YPosition,
            gridColumnStart: cell.XPosition,
            gridColumnEnd: cell.XPosition,
          }"
        >
          <h4>Source</h4>
          <ItemSelector
            style="width: 60%; min-width: 100px"
            :id="cell.id"
            :options="videoWallStore.getSources(canvas.ControllerId)"
            :selectedId="cell.sourceId"
            @onSelect="onSourceSelect(canvas.ControllerId, canvas.Id, cell.Id, $event)"
          ></ItemSelector>
        </div>
      </div>
    </CardBase>
  </div>
</template>

<style scoped>
.layout-controls {
  display: grid;
  gap: 20px;
  justify-items: stretch;
  width: 60%;
  align-self: center;
}
</style>
