import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { useToast } from 'vue-toastification'
import {
  sendDisplaysConfigQuery,
  sendScreenControl,
  sendDisplayInputSelect,
  sendDisplayPower,
} from '@/plugins/crestronCom/commands/videoCommands'

export const useDisplaysStore = defineStore('displaysStore', () => {
  const toast = useToast()
  const displays = ref([])

  const onlineDisplays = computed(() => {
    return displays.value.filter((display) => display.IsOnline)
  })

  const offlineDisplays = computed(() => {
    return displays.value.filter((display) => !display.IsOnline)
  })

  const displaysPoweredOn = computed(() => {
    return displays.value.filter((display) => display.PowerState)
  })

  const displaysPoweredOff = computed(() => {
    return displays.value.filter((display) => !display.PowerState)
  })

  const hasErrors = computed(() => {
    return displays.value.some((display) => !display.IsOnline)
  })

  /*---------------------------------------------------------------------------------
   * State Update Methods
   *--------------------------------------------------------------------------------*/

  /**
   * Updates the device state of the display with the given ID.
   * @param {object} state The JSON object representing the new state of the display.
   */
  function updateDisplayState(state) {
    try {
      let display = displays.value.find((display) => display.Id === state.Id)
      if (!display) return
      Object.assign(display, state)
    } catch (error) {
      console.error('state value: ', state, 'error: ', error)
      toast.error('Error updating display state: ' + error.message, 5000)
    }
  }

  /*---------------------------------------------------------------------------------
   * Send Command Methods
   *--------------------------------------------------------------------------------*/

  /**
   * Returns the display object with the given ID, or undefined if not found.
   * @param {string} id The unique ID of the display to find.
   * @returns {object} The display object with the given ID, or undefined.
   */
  function findDisplay(id) {
    return displays.value.find((display) => display.Id === id)
  }

  /**
   * Sets the power state of the display with the given ID. If the display does not exist, the method does nothing.
   * @param {string} id The unique ID of the display to control.
   * @param {boolean} powerState The power state to set, true for on, false for off.
   */
  function setDisplayPower(id, powerState) {
    const display = findDisplay(id)
    if (!display) return

    try {
      display.powerState = powerState
      sendDisplayPower(id, powerState)
    } catch (error) {
      toast.error('Error setting power state: ' + error.message)
    }
  }

  /**
   * Sends a command to raise the screen on the display with the given ID. If the display does not exist, the method does nothing.
   * @param {string} id The unique ID of the display to control.
   */
  function raiseScreen(id) {
    let display = findDisplay(id)
    if (!display) return

    sendScreenControl(id, true)
    toast.success(`${display.Label} screen raised`, { timeout: 2000 })
  }

  /**
   * Sends a command to lower the screen on the display with the given ID. If the display does not exist, the method does nothing.
   * @param {string} id The unique ID of the display to control.
   */
  function lowerScreen(id) {
    let display = findDisplay(id)
    if (!display) return

    sendScreenControl(id, false)
    toast.success(`${display.Label} screen lowered`, { timeout: 2000 })
  }

  /**
   * Sets the input of the display with the given ID. If the display does not exist, the method does nothing.
   * @param {string} id The unique ID of the display to control.
   * @param {string} inputNumber The ID of the input to select on the display.
   */
  function setDisplayInput(id, inputNumber) {
    const display = findDisplay(id)
    if (!display) return

    try {
      display.Inputs.forEach((input) => {
        input.Selected = input.Id === inputNumber
      })
      sendDisplayInputSelect(id, inputNumber)
    } catch (error) {
      toast.error('Error setting display input: ' + error.message)
    }
  }

  /**
   * Finds the ID of the currently selected input on a given display.
   * @param {object} display - The display object to query.
   * @returns {string} The ID of the selected input, or 'none' if no input is selected.
   */
  function getActiveInputId(display) {
    const input = display.Inputs.find((input) => input.Selected)
    return input ? input.Id : 'none'
  }

  /**
   * Sends a request to the control system to return all displays in the configuration.
   */
  function queryDisplays() {
    sendDisplaysConfigQuery()
  }

  return {
    displays,
    onlineDisplays,
    offlineDisplays,
    hasErrors,
    displaysPoweredOn,
    displaysPoweredOff,
    updateDisplayState,
    findDisplay,
    setDisplayPower,
    raiseScreen,
    lowerScreen,
    setDisplayInput,
    getActiveInputId,
    queryDisplays,
  }
})
