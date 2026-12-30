import { CrComLib } from '@crestron/ch5-crcomlib/build_bundles/cjs/cr-com-lib'
import { useSystemInfoStore } from '@/stores/systemInfoStore'
import { onlineHook, roomConfigHook } from '../api/apiHooks'
import { parseResponse } from './dataParser'
import { useToast } from 'vue-toastification'

function initCrestronHooks() {
  // Create global access to base connection
  window.CrComLib = CrComLib

  // These functions handle native bridge communication between the touchscreen and the control system
  window.bridgeReceiveIntegerFromNative = CrComLib.bridgeReceiveIntegerFromNative
  window.bridgeReceiveBooleanFromNative = CrComLib.bridgeReceiveBooleanFromNative
  window.bridgeReceiveStringFromNative = CrComLib.bridgeReceiveStringFromNative
  window.bridgeReceiveObjectFromNative = CrComLib.bridgeReceiveObjectFromNative
}

const roomCommands = {
  CONFIG: (store, cmd) => {
    store.roomName = cmd.Data.RoomName
    store.systemType = cmd.Data.RoomType
    store.powerStatus = cmd.Data.IsInUse
  },
  USESTATE: (store, cmd) => {
    store.powerStatus = cmd.Data.UseState
  },
  UICONFIG: (store, cmd) => {
    store.userInterfaces = cmd.Data.Interfaces
  },
  UISTATE: (store, cmd) => {
    store.updateUserInterface(cmd.Data.Interfaces)
  }
}

/**
 * Initializes global access to CrComLib (window.CrComLib) as well as the associated
 * bridge hooks.
 * Initializes subscriptions for all feedback plugins.
 * Creates the stores for all Pinia-monitored states associated with control system communication.
 */
export default function createCrestronPlugin() {
  const systemInfoStore = useSystemInfoStore()
  const toast = useToast();
  initCrestronHooks()

  // Begin monitoring online/offline status
  window.CrComLib.subscribeState(onlineHook.type, onlineHook.join, (state) => {
    if (state) {
      toast.success('Connected to control system', { timeout: 2000 })
    }
    else {
      toast.error('Disconnected from control system', { timeout: 5000 })
    }
  })

  let dataBuffer = ''
  window.CrComLib.subscribeState(roomConfigHook.type, roomConfigHook.join, (data) => {
    if (!data || data.length <= 0) return

    dataBuffer += data
    let separated = parseResponse(dataBuffer)
    dataBuffer = separated.remainingData

    if (separated.firstCommand) {
      try {
        let cmd = JSON.parse(separated.firstCommand)
        if (cmd.Command === 'ERROR') {
          console.error(
            `roomInfoFeedback - error RX received for ${cmd.Command}: ${cmd.Data.Message}`,
          )
          toast.error("Room error: " + cmd.Data.Message, 5000)
        } else {
          roomCommands[cmd.Command](systemInfoStore, cmd)
        }
      } catch (err) {
        console.error(err.message)
      }
    }
  })
}
