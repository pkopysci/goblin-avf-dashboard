import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import {
  sendLightingCongifQuery,
  sendSceneSelectCommand,
  sendLoadLevelCommand,
} from '@/plugins/crestronCom/commands/lightingCommands'

export const useLightingStore = defineStore('lightingStore', () => {
  const selectedScene = ref('none')
  const lightingControllers = ref([])

  const allScenes = computed(() => {
    let scenes = lightingControllers.value.flatMap((controller) => controller.Scenes)
    return scenes
  })

  const allZones = computed(() => {
    let zones = lightingControllers.value.flatMap((controller) => controller.Zones)
    return zones
  })

  const hasErrors = computed(() => {
    return lightingControllers.value.some((lightingController) => !lightingController.IsOnline)
  })

  /*---------------------------------------------------------------------------------
   * State Update Methods
   *--------------------------------------------------------------------------------*/
  function updateConfiguration(controllerList) {
    let newList = []
    controllerList.forEach((controller) => {
      let newController = {
        ...controller,
        Zones: controller.Zones.map((zone) => {
          return {
            Id: zone.Id,
            Label: zone.Label,
            Tags: zone.Tags,
            Level: zone.Load,
          }
        }),
      }

      newList.push(newController)
    })

    lightingControllers.value = newList
  }

  function updateControllerOnlineState(id, state) {
    let found = lightingControllers.value.find((controller) => controller.Id === id)
    if (found) {
      found.IsOnline = state
    }
  }

  function updateZoneLoad(id, load) {
    let found = allZones.value.find((zone) => zone.Id === id)
    if (found) {
      found.Level = load
    }
  }

  function updateSelectedScene(id) {
    selectedScene.value = id
  }

  /*---------------------------------------------------------------------------------
   * Send Command Methods
   *--------------------------------------------------------------------------------*/

  function queryConfig() {
    sendLightingCongifQuery()
  }

  function selectScene(id) {
    selectedScene.value = id
    if (lightingControllers.value.length < 0) return

    sendSceneSelectCommand(lightingControllers.value[0].Id, id)
  }

  function setZoneLevel(id, level) {
    let found = allZones.value.find((zone) => zone.Id === id)
    if (found) {
      found.Level = level
    }

    if (lightingControllers.value.length < 0) return
    sendLoadLevelCommand(lightingControllers.value[0].Id, id, level)
  }

  return {
    selectedScene,
    lightingControllers,
    allScenes,
    allZones,
    hasErrors,
    selectScene,
    setZoneLevel,
    queryConfig,
    updateConfiguration,
    updateControllerOnlineState,
    updateZoneLoad,
    updateSelectedScene,
  }
})
