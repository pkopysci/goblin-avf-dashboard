import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { setSytemUseState } from '@/plugins/crestronCom/commands/systemStateCommands'
import { useLightingStore } from './lightingStore'
import { useCameraStore } from './cameraStore'
import { useVideoWallStore } from './videoWallStore'

const SystemBaselineTag = 'baseline'
const EmptyInterface = {
  id: 'EMPTYUI',
  label: 'Empty Interface',
  manufacturer: 'N/A',
  model: 'N/A',
  tags: [],
  isOnline: false,
  ipId: 0,
  menuItems: [],
}

export const useSystemInfoStore = defineStore('systemInfoStore', () => {
  const lightingStore = useLightingStore()
  const cameraStore = useCameraStore()
  const videoWallStore = useVideoWallStore()

  const powerStatus = ref(false)
  const roomName = ref('building - Room Name')
  const systemType = ref('baseline')
  const userInterfaces = ref([])

  const baseRoutes = [
    {
      path: '/',
      name: 'Overview',
      icon: 'fa fa-home',
    },
    {
      path: '/videoControl',
      name: 'Video',
      icon: 'fa fa-video',
    },
    {
      path: '/audioControl',
      name: 'Audio',
      icon: 'fa fa-music',
    },
  ]

  const isBaseline = computed(() => {
    return systemType.value === SystemBaselineTag
  })

  const supportedRoutes = computed(() => {
    let supported = [...baseRoutes]

    if (lightingStore.lightingControllers.length > 0)
      supported.push({ path: '/lightingControl', name: 'Lighting', icon: 'fa fa-lightbulb' })

    if (cameraStore.cameras.length > 0)
      supported.push({ path: '/cameraControl', name: 'Cameras', icon: 'fa fa-video' })

    if (videoWallStore.videoWallControllers.length > 0)
      supported.push({ path: '/videoWallControl', name: 'Video Wall', icon: 'fa fa-border-all' })

    return supported
  })

  const primaryInterface = computed(() => {
    if (userInterfaces.value.length === 0) {
      return EmptyInterface
    }

    let primary = userInterfaces.value.find((ui) => ui.Tags.includes('primary'))
    return primary ? primary : userInterfaces.value[0]
  })

  const monitoredUserInterfaces = computed(() => {
    return userInterfaces.value.filter((userInterface) => !userInterface.Tags.includes('xpanel'));
  })

  const hasErrors = computed(() => {
    return userInterfaces.value.some((userInterface) => !userInterface.Tags.includes('xpanel') && !userInterface.IsOnline)
  })

  function updateUserInterface(interfaces) {
    if (!interfaces) return;
    try {
      interfaces.forEach((ui) => {
        let existing = userInterfaces.value.find((userInterface) => userInterface.Id === ui.Id)
        if (existing) {
          Object.assign(existing, ui)
        } else {
          userInterfaces.value.push(ui)
        }
      })
    } catch (error) {
      console.error('SystemInfoStore - updateUserInterface',error)
    }
  }

  function setPowerStatus(status) {
    powerStatus.value = status
    setSytemUseState(status)
  }

  return {
    userInterfaces,
    powerStatus,
    roomName,
    hasErrors,
    systemType,
    supportedRoutes,
    isBaseline,
    primaryInterface,
    monitoredUserInterfaces,
    updateUserInterface,
    setPowerStatus,
  }
})
