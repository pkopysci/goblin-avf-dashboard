import { useEndpointStore } from '@/stores/endpointStore'
import { endpointHook } from '../api/apiHooks'
import { parseResponse } from './dataParser'

const rxHandlers = {
  CONFIG: (store, cmd) => {
    store.endpoints = cmd.Data.Endpoints
  },
  STATE: (store, cmd) => {
    store.updateState(cmd.Data.Endpoint)
  },
}

export default function createEndpointPlugin() {
  const endpointStore = useEndpointStore()

  let dataBuffer = ''
  window.CrComLib.subscribeState(endpointHook.type, endpointHook.join, (data) => {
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
          console.error(`Endpoint feedback - error RX received: ${cmd.Data.Message}`)
          toast.error('Endpoint error: ' + cmd.Data.Message, 5000)
        } else {
          rxHandlers[cmd.Command](endpointStore, cmd)
        }
      } catch (error) {
        console.error(`createEndpointPlugin() - failed to parse response: ${error}`)
      }
    }
  })
}
