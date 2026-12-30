import { useLightingStore } from '@/stores/lightingStore'
import { lightingControlHook } from '../api/apiHooks'
import { parseResponse } from './dataParser'
import { useToast } from 'vue-toastification'

const rxHandlers = {
  CONFIG: (store, cmd) => {
    store.updateConfiguration(cmd.Data.Lights)
  },
  SCENE: (store, cmd) => {
    store.updateSelectedScene(cmd.Data.SceneId)
  },
  LOAD: (store, cmd) => {
    store.updateZoneLoad(cmd.Data.ZoneId, cmd.Data.Load)
  },
  STATUS: (store, cmd) => {
    store.updateControllerOnlineState(cmd.Data.ControlId, cmd.Data.IsOnline)
  },
}

export default function createLightingControlPlugin() {
  const lightingStore = useLightingStore()
  const toast = useToast()

  let dataBuffer = ''
  window.CrComLib.subscribeState(lightingControlHook.type, lightingControlHook.join, (data) => {
    if (!data || data.length <= 0) {
      return
    }

    dataBuffer += data
    const parsed = parseResponse(dataBuffer)
    dataBuffer = parsed.remainingData

    if (parsed.firstCommand) {
      try {
        const cmd = JSON.parse(parsed.firstCommand)

        if (cmd.Command === 'ERROR') {
          console.error(`deviceControlFeedback - error RX received: ${cmd.Data.Message}`)
          toast.error("Lighting error: " + cmd.Data.Message, 5000)
        } else {
          let cmd = JSON.parse(parsed.firstCommand)
          rxHandlers[cmd.Command](lightingStore, cmd)
        }

      } catch (error) {
        console.error(`createLightingControlPlugin() - failed to parse response: ${error}`)
      }
    }
  })
}
