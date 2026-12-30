import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { useVideoRoutingStore } from './videoRoutingStore'
import {
  sendAudioConfigQuery,
  sendAudioOutputLevel,
  sendAudioOutputMute,
  sendAudioInputMute,
  sendAudioInputLevel,
  sendMatrixAudioRoute,
} from '@/plugins/crestronCom/commands/audioCommands'

export const useAudioStore = defineStore('audioStore', () => {
  const videoRoutingStore = useVideoRoutingStore()

  const outputs = ref([])

  const inputs = ref([])

  const dsps = ref([])

  const backups = ref([])

  const microphones = computed(() => {
    return inputs.value.filter((input) => input.Tags.includes('microphone'))
  })

  const nonAvrDsps = computed(() => {
    return dsps.value.filter((dsp) => !videoRoutingStore.avrs.find((avr) => avr.Id === dsp.Id))
  })

  const routableInputs = computed(() => {
    return inputs.value.filter((input) => !input.Tags.includes('microphone'))
  })

  const hasErrors = computed(() => {
    return dsps.value.some((dsp) => !dsp.IsOnline)
  })

  const activeBackupDsps = computed(() => {
    return backups.value.filter((backup) => backup.RedundantDeviceActive)
  })

  const existingBackups = computed(() => {
    return backups.value.filter((backup) => backup.RedundantDeviceExists)
  })

  function findInput(id) {
    let found = inputs.value.find((source) => source.id === id)
    if (found) {
      return found
    } else {
      return {
        id: 'empty',
        label: '',
        icon: '',
        mute: false,
        level: 0,
        tags: [],
        zoneControls: [],
      }
    }
  }

  /**
   * Finds an audio destination by its ID.
   * @param {string} id The unique ID of the destination to find.
   * @returns {object} The destination object if found, otherwise an empty destination object.
   */
  function findDestination(id) {
    let found = outputs.value.find((destination) => destination.id === id)
    if (found) {
      return found
    } else {
      return {
        id: 'empty',
        label: '',
        icon: '',
        routedInput: '',
        mute: false,
        level: 0,
        tags: [],
      }
    }
  }

  /*---------------------------------------------------------------------------------
   * State Update Methods
   *--------------------------------------------------------------------------------*/

  function updateBackupDevice(deviceInfo) {
    let found = backups.value.find(x => x.Id === deviceInfo.Id)
    if (!found) return
    found.RedundantDeviceActive = deviceInfo.RedundantDeviceActive
    found.RedundantDeviceOnline = deviceInfo.RedundantDeviceOnline
    found.IsOnline = deviceInfo.RedundantDeviceOnline
  }

  function updateBackups(devices) {
    backups.value = [];
    devices.forEach((device) => {
      device.Label = device.Label + ' (backup)'
      device.IsOnline = device.RedundantDeviceOnline
      backups.value.push(device)
    })
  }

  function updateDsps(devices) {
    dsps.value = devices
  }

  function updateDspState(state) {
    let found = dsps.value.find((dsp) => dsp.Id === state.Id)
    if (!found) return

    Object.assign(found, state)
  }

  /**
   * Updates the level of the output with the given ID. Does nothing if the output is not found.
   * @param {string} id The unique ID of the output to update.
   * @param {number} level The new level of the output, from 0 to 100.
   */
  function updateOutputLevel(id, level) {
    let found = outputs.value.find((output) => output.Id === id)
    if (found) {
      found.Level = level
    }
  }

  /**
   * Updates the mute state of the output with the given ID. Does nothing if the output is not found.
   * @param {string} id The unique ID of the output to update.
   * @param {boolean} mute The new mute state of the output, true if muted, false if not.
   */
  function updateOutputMute(id, mute) {
    let found = outputs.value.find((output) => output.Id === id)
    if (found) {
      found.MuteState = mute
    }
  }

  /**
   * Updates the level of the input with the given ID. Does nothing if the input is not found.
   * @param {string} id The unique ID of the input to update.
   * @param {number} level The new level of the input, from 0 to 100.
   */
  function updateInputLevel(id, level) {
    let found = inputs.value.find((input) => input.Id === id)
    if (found) {
      found.Level = level
    }
  }

  /**
   * Updates the mute state of the input with the given ID. Does nothing if the input is not found.
   * @param {string} id The unique ID of the input to update.
   * @param {boolean} mute The new mute state of the input, true if muted, false if not.
   */
  function updateInputMute(id, mute) {
    let found = inputs.value.find((input) => input.Id === id)
    if (found) {
      found.MuteState = mute
    }
  }

  /**
   * Updates the routed input of the output with the given ID. Does nothing if the output is not found.
   * @param {string} outputId The unique ID of the output to update.
   * @param {string} inputId The unique ID of the input to route to the destination.
   */
  function updateRoute(outputId, inputId) {
    let found = outputs.value.find((output) => output.Id === outputId)
    if (found) {
      found.RoutedInput = inputId
    }
  }

  /*---------------------------------------------------------------------------------
   * Send Command Methods
   *--------------------------------------------------------------------------------*/

  /**
   * Sets the mute state of the output with the given ID. Sends a command to update the mute state in the control system.
   * Does nothing if the output is not found.
   * @param {string} id The unique ID of the output to update.
   * @param {boolean} mute The new mute state of the output, true if muted, false if not.
   */

  function setOutputMute(id, mute) {
    let found = outputs.value.find((output) => output.Id === id)
    if (!found) return

    found.MuteState = mute
    sendAudioOutputMute(id, mute)
  }

  /**
   * Sets the level of the output with the given ID. Sends a command to update the level in the control system.
   * Does nothing if the output is not found.
   * @param {string} id The unique ID of the output to update.
   * @param {number} level The new level of the output, from 0 to 100.
   */
  function setOutputLevel(id, level) {
    let found = outputs.value.find((output) => output.Id === id)
    if (!found) return

    found.level = level
    sendAudioOutputLevel(id, level)
  }

  /**
   * Sets the mute state of the input with the given ID. Sends a command to update the mute state in the control system.
   * Does nothing if the input is not found.
   * @param {string} id The unique ID of the input to update.
   * @param {boolean} mute The new mute state of the input, true if muted, false if not.
   */
  function setInputMute(id, mute) {
    let found = inputs.value.find((input) => input.Id === id)
    if (!found) return

    found.MuteState = mute
    sendAudioInputMute(id, mute)
  }

  /**
   * Sets the level of the input with the given ID. Sends a command to update the level in the control system.
   * Does nothing if the input is not found.
   * @param {string} id The unique ID of the input to update.
   * @param {number} level The new level of the input, from 0 to 100.
   */
  function setInputLevel(id, level) {
    let found = inputs.value.find((input) => input.Id === id)
    if (!found) return

    found.Level = level
    sendAudioInputLevel(id, level)
  }

  /**
   * Sets the audio route of the output with the given outputId to the source with the given sourceId.
   * Does nothing if the output is not found.
   * @param {string} outputId The ID of the output to change the audio route for.
   * @param {string} sourceId The ID of the source to route the audio to.
   */
  function setAudioRoute(outputId, sourceId) {
    let found = outputs.value.find((output) => output.Id === outputId)
    if (!found) return

    found.RoutedInput = sourceId
    sendMatrixAudioRoute(outputId, sourceId)
  }

  /**
   * Sends a request to the control system for the full audio system configuration.
   * This will update the audio inputs, outputs, and DSPs in the store.
   */
  function queryConfig() {
    sendAudioConfigQuery()
  }

  return {
    outputs,
    inputs,
    routableInputs,
    microphones,
    dsps,
    backups,
    nonAvrDsps,
    hasErrors,
    activeBackupDsps,
    existingBackups,
    updateBackups,
    updateDsps,
    findInput,
    findDestination,
    setOutputMute,
    setOutputLevel,
    setInputMute,
    setInputLevel,
    setAudioRoute,
    queryConfig,
    updateOutputLevel,
    updateOutputMute,
    updateInputMute,
    updateInputLevel,
    updateRoute,
    updateDspState,
    updateBackupDevice
  }
})
