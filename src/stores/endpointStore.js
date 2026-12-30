import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { useToast } from 'vue-toastification'
import { sendEndpointConfigQuery } from '@/plugins/crestronCom/commands/endpointCommands'

export const useEndpointStore = defineStore('endpointStore', () => {
  const toast = useToast()
  const endpoints = ref([])


  const nonProcessorEndpoints = computed(() => {
    return endpoints.value.filter((endpoint) => endpoint.Model !== 'Processor')
  })
  /*---------------------------------------------------------------------------------
   * State Update Methods
   *--------------------------------------------------------------------------------*/
  function UpdateEndpointState(state) {
    try {
      let endpoint = endpoints.value.find((endpoint) => endpoint.Id === state.Id)
      if (!endpoint) return
      Object.assign(endpoint, state)
    } catch (error) {
      console.error('state value: ', state, 'error: ', error)
      toast.error('Error updating endpoint state: ' + error.message, 5000)
    }
  }

  /*---------------------------------------------------------------------------------
   * Send Command Methods
   *--------------------------------------------------------------------------------*/

  function queryConfig() {
    sendEndpointConfigQuery()
  }

  return {
    endpoints,
    nonProcessorEndpoints,
    UpdateEndpointState,
    queryConfig
  }
})
