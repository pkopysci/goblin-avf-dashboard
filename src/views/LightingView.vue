<script setup>
import { useLightingStore } from '@/stores/lightingStore'
import CardBase from '@/components/cards/CardBase.vue'
import LevelControl from '@/components/elements/LevelControl.vue'
import StatusCard from '@/components/cards/StatusCard.vue'

const lightingStore = useLightingStore()

const onZoneChange = (dataObject) => {
  lightingStore.setZoneLevel(dataObject.channelId, dataObject.level)
}
</script>
 
<template>
  <div class="flex width-100 gap-20 width-content-max flex-column">
    <StatusCard header-title="Controller Status" :items="lightingStore.lightingControllers" />

    <div class="flex width-100 gap-20">
      <CardBase headerTitle="Scene Selection" header-icon="fa fa-hourglass" style="width: 50%">
        <div class="flex width-100 flex-column justfy-space-between gap-20">
          <span
            v-for="scene in lightingStore.allScenes"
            :key="scene.Id"
            class="flex align-center gap-20"
          >
            <input
              type="checkbox"
              :id="scene.Id"
              :name="scene.Label"
              :value="scene.Id"
              :checked="lightingStore.selectedScene === scene.Id"
              @change="lightingStore.selectScene(scene.Id)"
            />
            <label :for="scene.Id">{{ scene.Label }}</label>
          </span>
        </div>
      </CardBase>

      <CardBase headerTitle="Zone Loads" header-icon="fa fa-lightbulb" style="width: 100%">
        <div v-if="lightingStore.allZones.length > 0" class="flex flex-column gap-20 width-100">
          <span
            class="flex width-100 gap-20 justfy-space-between"
            v-for="zone in lightingStore.allZones"
            :key="zone.id"
          >
            <p style="width: 40%">{{ zone.Label }}</p>
            <LevelControl :channel="zone" @onLevel="onZoneChange" :class="'width-100'" />
          </span>
        </div>
        <div v-else class="flex align-center justify-center width-100">
          <h3 class="lg light">Not Available</h3>
        </div>
      </CardBase>
    </div>
  </div>
</template>
