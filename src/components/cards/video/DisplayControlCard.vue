<script setup>
import { useDisplaysStore } from '@/stores/displaysStore'
import CardBase from '../CardBase.vue'
import StatusLabel from '@/components/elements/StatusLabel.vue'
import ToggleButton from '@/components/elements/ToggleButton.vue'
import ItemSelector from '@/components/elements/ItemSelector.vue'
import AppButton from '@/components/elements/AppButton.vue'

const displaysStore = useDisplaysStore()

const onInputSelect = (displayId, inputId) => {
  displaysStore.setDisplayInput(displayId, inputId)
}

const onScreenUp = (displayId) => {
  displaysStore.raiseScreen(displayId)
}

const onScreenDown = (displayId) => {
  displaysStore.lowerScreen(displayId)
}
</script>

<template>
  <CardBase headerTitle="Display Control" header-icon="fa fa-tv">
    <table class="width-100">
      <thead class="strong">
        <tr>
          <th>Name</th>
          <th>Model</th>
          <th>Online Status</th>
          <th>Power</th>
          <!-- <th>Local Input</th> -->
          <th>Screen</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="display in displaysStore.displays" :key="display.Id">
          <td>{{ display.Label }}</td>
          <td>{{ display.Model }}</td>
          <td>
            <StatusLabel :status="display.IsOnline" />
          </td>
          <td>
            <ToggleButton :isOn="display.PowerState" @onToggle="displaysStore.setDisplayPower(display.Id, !display.PowerState)
              " />
          </td>
          <!-- input selection on the display may be implemented in the future but is disable for now -->
          <!-- <td v-if="display.Inputs.length > 0">
            <ItemSelector v-if="display.Inputs.length > 0" :options="display.Inputs" :id="display.Id"
              :selectedId="displaysStore.getActiveInputId(display)" @onSelect="onInputSelect(display.Id, $event)" />
              <span v-else>Not Supported</span>
          </td> -->
          <td>
            <span v-if="display.HasScreen" class="flex gap-20 width-100">
              <AppButton @click="onScreenUp(display.Id)">
                <i class="fa fa-chevron-up"></i>
              </AppButton>
              <AppButton @click="onScreenDown(display.Id)"><i class="fa fa-chevron-down"></i></AppButton>
            </span>
          </td>
        </tr>
      </tbody>
    </table>
  </CardBase>
</template>
