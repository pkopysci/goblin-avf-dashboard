import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import {
  sendGetConfigQuery,
  sendPresetRecall,
  sendPowerControl,
} from '@/plugins/crestronCom/commands/cameraCommands'

export const useCameraStore = defineStore('cameraStore', () => {
  const cameras = ref([])
  const supported = ref(false)

  const hasErrors = computed(() => {
    return cameras.value.some((camera) => !camera.IsOnline)
  })

  /*---------------------------------------------------------------------------------
   * State Update Methods
   *--------------------------------------------------------------------------------*/

  function updateCameraState(newState) {
    const camera = cameras.value.find((c) => c.Id === newState.Id)
    if (camera) {
      Object.assign(camera, newState)
    }
  }

  /*---------------------------------------------------------------------------------
   * Send Command Methods
   *--------------------------------------------------------------------------------*/

  function setCameraPower(id, state) {
    const camera = cameras.value.find((c) => c.Id === id)
    if (camera) {
      camera.PowerState = state
      sendPowerControl(id, state)
    }
  }

  function recallPreset(id, presetId) {
    sendPresetRecall(id, presetId)
  }

  function queryConfig() {
    sendGetConfigQuery()
  }

  return {
    supported,
    cameras,
    hasErrors,
    setCameraPower,
    recallPreset,
    queryConfig,
    updateCameraState
  }
})
