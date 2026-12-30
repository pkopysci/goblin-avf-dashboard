import { useVideoRoutingStore } from '@/stores/videoRoutingStore'
import { useDisplaysStore } from '@/stores/displaysStore'
import { displaysChangeHook, videoControlHook } from '../api/apiHooks'
import { parseResponse } from './dataParser'
import { useToast } from 'vue-toastification'

const updateFullConfig = (store, cmd) => {
  store.inputs = cmd.Data.Sources
  store.outputs = cmd.Data.Destinations
  store.avrs = cmd.Data.AvRouters
  store.globalBlank = cmd.Data.Blank
  store.globalFreeze = cmd.Data.Freeze
  store.updateAvIpEndpoints(cmd.Data.Endpoints)
}

const videoCommands = {
  CONFIG: updateFullConfig,
  ROUTE: (store, cmd) => {
    try {
      store.updateVideoRoute(cmd.Data.DestId, cmd.Data.SrcId)
    } catch (e) {
      console.error('Video route' + e)
    }
  },
  GLOBALFREEZE: (store, cmd) => {
    try {
      store.globalFreeze = cmd.Data.State
    } catch (e) {
      console.error('Global freeze' + e)
    }
  },
  GLOBALBLANK: (store, cmd) => {
    try {
      store.globalBlank = cmd.Data.State
    } catch (e) {
      console.error('Global blank' + e)
    }
  },
  STATUS: (store, cmd) => {
    try {
      store.updateAvrDeviceState(cmd.Data)
    } catch (e) {
      console.error('STATUS' + e)
    }
  },
  AVIPENDPOINT: (store, cmd) => {
    try {
      store.updateAvIpEndpointStatus(cmd.Data.Endpoint)
    } catch (e) {
      console.error("AVIPENDPOINT" + e)
    }
  },
  INPUT: (store, cmd) => {
    try {
      store.updateVideoInputState(cmd.Data.Input)
    } catch (e) {
      console.error('INPUT' + e)
    }
  }
}

const displayCommands = {
  CONFIG: (store, cmd) => (store.displays = cmd.Data.Displays),
  STATUS: (store, cmd) => store.updateDisplayState(cmd.Data),
}

/**
 * Initializes subscriptions for video and display control feedback plugins.
 * Updates associated states in the video store when commands are received.
 */
export default function createVideoControlPlugin() {
  const videoRoutingStore = useVideoRoutingStore()
  const displayStore = useDisplaysStore()
  const toast = useToast()

  // video hooks
  let dataBuffer = ''
  window.CrComLib.subscribeState(videoControlHook.type, videoControlHook.join, (data) => {
    if (!data || data.length <= 0) return

    dataBuffer += data
    const parsed = parseResponse(dataBuffer)
    dataBuffer = parsed.remainingData

    if (parsed.firstCommand && parsed.firstCommand.length > 0) {
      try {
        let cmd = JSON.parse(parsed.firstCommand)
        if (cmd.Command === 'ERROR') {
          console.error(`videoInfoFeedback - error RX received: ${cmd.Data.Message}`)
          toast.error("Video control error: " + cmd.Data.Message, 5000)
        } else {
          videoCommands[cmd.Command](videoRoutingStore, cmd)
        }
      } catch (err) {
        console.error(
          `createVideoControlPlugin - failed to parse response: ${parsed.firstCommand}\n${err.message}`,
        )
      }
    }
  })

  // display hooks
  let displayDataBuffer = ''
  window.CrComLib.subscribeState(displaysChangeHook.type, displaysChangeHook.join, (data) => {
    displayDataBuffer += data
    let parsed = parseResponse(displayDataBuffer)
    displayDataBuffer = parsed.remainingData

    if (parsed.firstCommand && parsed.firstCommand.length > 0) {
      try {
        const cmd = JSON.parse(parsed.firstCommand)
        if (cmd.Command === 'ERROR') {
          console.error(`displayInfoFeedback - error RX received: ${cmd.Data.Message}`)
          toast.error("Display error: " + cmd.Data.Message, 5000)
        } else {
          displayCommands[cmd.Command](displayStore, cmd)
        }
      } catch (err) {
        console.error(
          `createVideoControlPlugin - failed to parse display response: ${parsed.firstCommand}\n${err.message}`,
        )
      }
    }
  })
}
