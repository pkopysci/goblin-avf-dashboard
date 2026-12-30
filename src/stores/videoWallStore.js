import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import {
  sendVideoWallConfigQuery,
  sendVideoWallCellRouteRequest,
  sendVideoWallLayoutSelect
} from '@/plugins/crestronCom/commands/videoWallCommands'

export const useVideoWallStore = defineStore('videoWallStore', () => {
  const videoWallControllers = ref([])

  const allCanvases = computed(() => {
    return videoWallControllers.value.flatMap((controller) =>
      controller.Canvases.map((canvas) => ({ ...canvas, ControllerId: controller.Id })),
    )
  })

  const hasErrors = computed(() => {
    return videoWallControllers.value.some((videoWallController) => !videoWallController.IsOnline)
  })

  /*---------------------------------------------------------------------------------
   * State Update Methods
   *--------------------------------------------------------------------------------*/
  
  function updateCellRoute(controllerId, canvasId, cellId, sourceId) {
    let controller = videoWallControllers.value.find((controller) => controller.Id === controllerId)
    if (!controller) return

    let canvas = controller.Canvases.find((canvas) => canvas.Id === canvasId)
    if (!canvas) return

    let layout = canvas.Layouts.find((layout) => layout.Id === canvas.ActiveLayout)
    if (!layout) return

    let cell = layout.Cells.find((cell) => cell.Id === cellId)
    if (!cell) return

    cell.SourceId = sourceId
  }

  function updateSelectedLayout(controllerId, canvasId, layoutId) {
    let controller = videoWallControllers.value.find((controller) => controller.Id === controllerId)
    if (!controller) return

    let canvas = controller.Canvases.find((canvas) => canvas.Id === canvasId)
    if (!canvas) return

    canvas.ActiveLayout = layoutId
  }

  function updateControllerOnlineState(id, state) {
    let controller = videoWallControllers.value.find((controller) => controller.Id === id)
    if (controller) controller.IsOnline = state
  }

  /*---------------------------------------------------------------------------------
   * Send Command Methods
   *--------------------------------------------------------------------------------*/

  function getActiveLayout(canvasId) {
    let canvas = allCanvases.value.find((canvas) => canvas.Id === canvasId)
    if (!canvas) return { Height: 0, Width: 0, Cells: [] }

    let layout = canvas.Layouts.find((layout) => layout.Id === canvas.ActiveLayout)
    if (!layout) return { Height: 0, Width: 0, Cells: [] }

    return layout
  }

  function getSources(controllerId) {
    var controller = videoWallControllers.value.find((controller) => controller.Id === controllerId)
    return controller ? controller.Sources : []
  }

  function setLayout(controllerId, canvasId, layoutId) {
    sendVideoWallLayoutSelect(controllerId, canvasId, layoutId)
  }

  function setCellSource(controllerId, canvasId, cellId, sourceId) {
    sendVideoWallCellRouteRequest(controllerId, canvasId, cellId, sourceId)
  }

  function getController(controllerId) {
    let controller = videoWallControllers.value.find((controller) => controller.Id === controllerId)
    return controller ? controller : { Label: '', Id: '' }
  }

  function queryConfig() {
    sendVideoWallConfigQuery()
  }

  return {
    videoWallControllers,
    allCanvases,
    hasErrors,
    getActiveLayout,
    getSources,
    getController,
    setLayout,
    setCellSource,
    queryConfig,
    updateCellRoute,
    updateSelectedLayout,
    updateControllerOnlineState
  }
})
