import { videoWallHook } from '../api/apiHooks'
import { parseResponse } from './dataParser'
import { useVideoWallStore } from '@/stores/videoWallStore'
import { useToast } from 'vue-toastification'

const commands = {
  CONFIG: (store, cmd) => {
    store.videoWallControllers = cmd.Data.Controllers
  },
  ROUTE: (store, cmd) => {
    store.updateCellRoute(cmd.Data.CtId, cmd.Data.CaId, cmd.Data.CeId, cmd.Data.ScId)
  },
  LAYOUT: (store, cmd) => {
    store.updateSelectedLayout(cmd.Data.ControlId, cmd.Data.CanvasId, cmd.Data.LayoutId)
  },
  STATUS: (store, cmd) => {
    store.updateControllerOnlineState(cmd.Data.ControlId, cmd.Data.IsOnline)
  }
}

/**
 * Initializes the video wall plugin, which monitors the video wall join
 * for RX messages from the control system. When a message is received, it is
 * parsed and the appropriate action is taken based on the command received.
 */
export default function createVideoWallPlugin() {
  const videoWallStore = useVideoWallStore()
  const toast = useToast()

  let dataBuffer = ''
  window.CrComLib.subscribeState(videoWallHook.type, videoWallHook.join, (data) => {
    if (!data || data.length <= 0) {
      return
    }

    dataBuffer += data
    const parsed = parseResponse(dataBuffer)
    dataBuffer = parsed.remainingData

    if (parsed.firstCommand) {
      try {
        let cmd = JSON.parse(parsed.firstCommand)
        if (cmd.Command === 'ERROR') {
          console.error(
            `videoWallFeedback - error RX received for ${cmd.Command}: ${cmd.Data.Message}`          
          )
          toast.error("Video wall error: " + cmd.Data.Message, 5000)
        } else {
          commands[cmd.Command](videoWallStore, cmd)
        }
      } catch (error) {
        console.error(`createVideoWallPlugin() - failed to parse response: ${error}`)
      }
    }
  })
}
