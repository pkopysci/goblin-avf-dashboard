<script setup>
import { useCameraStore } from '@/stores/cameraStore'
import ToggleButton from '@/components/elements/ToggleButton.vue'
import CardBase from '@/components/cards/CardBase.vue'
import StatusLabel from '@/components/elements/StatusLabel.vue'
import ItemSelector from '@/components/elements/ItemSelector.vue'

const cameraStore = useCameraStore()

const onCameraPower = (id, state) => {
  cameraStore.setCameraPower(id, state)
}

const onPresetSelect = (cameraId, presetId) => {
  if (presetId === 'selector') return
  cameraStore.recallPreset(cameraId, presetId)
}
</script>

<template>
  <div class="flex width-100 gap-20 flex-column width-content-max">
    <CardBase header-icon="fa fa-camera" header-title="Cameras">
      <div class="flex width-100 justfy-space-between">
        <table class="width-100">
          <thead>
            <tr>
              <th>Name</th>
              <th>Model</th>
              <th>Online Status</th>
              <th>Power</th>
              <th>Recall Preset</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="camera in cameraStore.cameras" :key="camera.Id">
              <td>{{ camera.Label }}</td>
              <td>{{ camera.Model }}</td>
              <td>
                <StatusLabel :status="camera.IsOnline"></StatusLabel>
              </td>
              <td>
                <ToggleButton v-if="camera.SupportsPowerControl" :isOn="camera.PowerState" @onToggle="onCameraPower(camera.Id, !camera.PowerState)" />
                <span v-else>Not Supported</span>
              </td>
              <td>
                <ItemSelector
                  v-if="camera.Presets.length > 0"
                  :id="camera.Id"
                  :options="[{Id: 'selector', Label: 'Select Preset'}, ...camera.Presets]"
                  :selectedId="'selector'"
                  @onSelect="(event) => onPresetSelect(camera.Id, event)"
                ></ItemSelector>
                <span v-else>No Presets Available</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </CardBase>
  </div>
</template>
