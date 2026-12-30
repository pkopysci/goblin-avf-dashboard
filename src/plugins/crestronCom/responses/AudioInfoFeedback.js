import { useAudioStore } from '@/stores/audioStore'
import { audioControlHook } from '../api/apiHooks'
import { parseResponse } from './dataParser'
import { useToast } from 'vue-toastification'

const commands = {
  CONFIG: (store, cmd) => {

    console.log('AudioInfoFeedback - CONFIG received: ', cmd)

    store.outputs = cmd.Data.Outputs
    store.inputs = cmd.Data.Inputs
    store.updateDsps(cmd.Data.Dsp)
    store.updateBackups(cmd.Data.AudioBackups)
  },
  LEVEL: (store, cmd) => {
    if (cmd.Data.Io === 'INPUT') {
      store.updateInputLevel(cmd.Data.Id, cmd.Data.Level)
    } else if (cmd.Data.Io === 'OUTPUT') {
      store.updateOutputLevel(cmd.Data.Id, cmd.Data.Level)
    } else {
      console.error('AudioInfoFeedback - unknown level IO received: ' + cmd.Data.Io)
    }
  },
  MUTE: (store, cmd) => {
    if (cmd.Data.Io === 'INPUT') {
      store.updateInputMute(cmd.Data.Id, cmd.Data.Mute)
    } else if (cmd.Data.Io === 'OUTPUT') {
      store.updateOutputMute(cmd.Data.Id, cmd.Data.Mute)
    } else {
      console.error('AudioInfoFeedback - unknown mute IO received: ' + cmd.Data.Io)
    }
  },
  ZONE: (store, cmd) => {
    // TODO: Implment zone control if necessary
  },
  ROUTE: (store, cmd) => {
    store.updateRoute(cmd.Data.OutId, cmd.Data.InId)
  },
  STATUS: (store, cmd) => {
    store.updateDspState(cmd.Data.AudioDevice)
  },
  REDUNDANT: (store, cmd) => {
    store.updateBackupDevice(cmd.Data.Device)
  }
}

export default function createAudioControlPlugin() {
  const audioStore = useAudioStore()
  const toast = useToast()

  let dataBuffer = ''
  window.CrComLib.subscribeState(audioControlHook.type, audioControlHook.join, (data) => {
    if (!data || data.length <= 0) return

    dataBuffer += data
    const parsed = parseResponse(dataBuffer)
    dataBuffer = parsed.remainingData
    if (parsed.firstCommand && parsed.firstCommand.length > 0) {
      try {
        const cmd = JSON.parse(parsed.firstCommand)
        if (cmd.Command === 'ERROR') {
          console.error(`AudioInfoFeedback - error RX received: ${cmd.Data.Message}`)
          toast.error('Audio error: ' + cmd.Data.Message, 5000)
        } else {
          commands[cmd.Command](audioStore, cmd)
        }
      } catch (err) {
        console.error(
          `AudioInfoFeedback.createAudioControlPlugin() - failed to parse response: ${err.message}`,
        )
      }
    }
  })
}
