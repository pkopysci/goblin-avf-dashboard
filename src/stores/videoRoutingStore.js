import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import {
  sendGlobalBlank,
  sendGlobalFreeze,
  sendMatrixVideoRoute,
  sendVideoConfigQuery,
} from '@/plugins/crestronCom/commands/videoCommands'

export const useVideoRoutingStore = defineStore('videoRoutingStore', () => {
  const inputs = ref([])
  const outputs = ref([])
  const avrs = ref([])
  const AvIpEndpoints = ref([])
  const globalBlank = ref(false)
  const globalFreeze = ref(false)

  const firstFiveOutputs = computed(() => {
    return outputs.value.slice(0, 5)
  })

  const hasErrors = computed(() => {
    return avrs.value.some((avr) => !avr.IsOnline) && AvIpEndpoints.value.some((endpoint) => !endpoint.IsOnline)
  })

  /**
   * Retrieves a video input by its ID.
   *
   * @param {string} id - The ID of the video input to find.
   * @returns {object} - Returns the video input object if found,
   *                     otherwise returns a default object representing an empty input.
   */
  function getSource(id) {
    var input = inputs.value.find((input) => input.Id === id)
    if (input) {
      return input
    } else {
      return {
        Id: 'empty',
        Label: '',
        Icon: '',
        HasSync: false,
        Tags: [],
      }
    }
  }

  /*---------------------------------------------------------------------------------
   * State Update Methods
   *--------------------------------------------------------------------------------*/

  /**
   * Updates the state of the AVR device with the given state. Does nothing if the AVR device is not found.
   * @param {object} state The JSON object representing the state of the AVR device.
   */
  function updateAvrDeviceState(state) {
    let avr = avrs.value.find((avr) => avr.Id === state.Id)
    if (avr) Object.assign(avr, state)
  }


  function updateAvIpEndpoints(newEndpoints) {

    AvIpEndpoints.value.forEach((item) => {
      errorStore.removeError(item.Id)
    })

    AvIpEndpoints.value = newEndpoints

    AvIpEndpoints.value.forEach((item) => {
      if (!item.IsOnline) {
        errorStore.addError(item.Id, `${item.Label} @ ${item.Id} is offline.`)
      }
    })
  }

  function updateAvIpEndpointStatus(endpointObject) {
    if (
      !checkDefined(endpointObject, 'endpointObject', 'videoStore.updateAvIpEndpointStatus')
    ) {
      return false
    }

    let index = AvIpEndpoints.value.findIndex((x) => x.Id === endpointObject.Id)
    if (index >= 0) {
      AvIpEndpoints.value[index] = endpointObject
      if (endpointObject.IsOnline) {
        errorStore.removeError(endpointObject.Id)
      }
      else {
        errorStore.addError(endpointObject.Id, `${endpointObject.Label} @ ${item.Id} is offline.`)
      }
    }
  }

  /**
   * Updates the video route of the output with the given outputId to the source with the given sourceId.
   * @param {string} outputId The ID of the output to change the video route for.
   * @param {string} sourceId The ID of the source to route the video to.
   */
  function updateVideoRoute(outputId, sourceId) {
    let output = outputs.value.find((output) => output.Id === outputId)
    if (!output) return

    output.CurrentSourceId = sourceId
  }

  /**
   * Updates the state of the video input with the given state. Does nothing if the input is not found.
   * @param {object} state The JSON object representing the state of the video input.
   */
  function updateVideoInputState(state) {
    let input = inputs.value.find((input) => input.Id === state.Id)
    if (input) Object.assign(input, state)
  }

  /*---------------------------------------------------------------------------------
   * Send Command Methods
   *--------------------------------------------------------------------------------*/

  /**
   * Send a request to the control system to change the video blank state of all video outputs.
   * @param {boolean} state the video blank status for all outputs. true = blank, false = unblank
   */
  function setGloablBlank(state) {
    globalBlank.value = state
    sendGlobalBlank(state)
  }

  /**
   * Send a request to the control system to change the video freeze state of all video outputs.
   * @param {boolean} state the video freeze status for all outputs. true = freeze, false = unfreeze
   */
  function setGloablFreeze(state) {
    globalFreeze.value = state
    sendGlobalFreeze(state)
  }

  /**
   * Sets the video route for a specified output.
   * Updates the current source of the given output and sends the routing command
   * to the control system. Does nothing if the output is not found.
   *
   * @param {string} outputId - The unique ID of the destination output.
   * @param {string} sourceId - The unique ID of the source to route to the output.
   */
  function setVideoRoute(outputId, sourceId) {
    const output = outputs.value.find((output) => output.Id === outputId)
    if (!output) return

    output.CurrentSourceId = sourceId
    sendMatrixVideoRoute(outputId, sourceId)
  }

  /**
   * Requests the full video system configuration from the control system. This will
   * update the video inputs, outputs, and AVRs in the store.
   */
  function queryConfig() {
    sendVideoConfigQuery()
  }

  return {
    inputs,
    outputs,
    avrs,
    AvIpEndpoints,
    globalBlank,
    globalFreeze,
    firstFiveOutputs,
    hasErrors,
    updateAvrDeviceState,
    updateVideoRoute,
    updateVideoInputState,
    updateAvIpEndpoints,
    updateAvIpEndpointStatus,
    getSource,
    setGloablBlank,
    setGloablFreeze,
    setVideoRoute,
    queryConfig,
  }
})
