import { getWebXPanel, runsInContainerApp } from '@crestron/ch5-webxpanel'

export var hostId = undefined
export var ipId = undefined
export var roomId = undefined
export var authToken = undefined

/**
 * Initialzes CH5-webxpanel connection.
 * Expected URL parameters: host, ipid, roomid
 */
export function createCrestronXpanelPlugin() {
  console.log('creating Crestron XPanel...')

  const { WebXPanel, isActive, WebXPanelConfigParams, WebXPanelEvents } =
    getWebXPanel(!runsInContainerApp())

  if (!isActive) {
    return
  }

  WebXPanel.addEventListener(WebXPanelEvents.NOT_AUTHORIZED, ({ detail }) => {
    window.location.href = detail.redirectTo
  })

  const httpQuery = window.location.search
  const urlParams = new URLSearchParams(httpQuery)

  WebXPanelConfigParams.host = urlParams.has('host') ? urlParams.get('host') : '192.168.1.3'
  WebXPanelConfigParams.ipId = urlParams.has('dashboardid') ? urlParams.get('dashboardid') : '40'
  WebXPanelConfigParams.roomId = urlParams.has('roomid') ? urlParams.get('roomid') : ''
  WebXPanelConfigParams.authToken = urlParams.has('authToken') ? urlParams.get('authToken') : ''
  
  //sessionStorage.setItem(hostId, urlParams.get('host'))
  hostId = urlParams.get('host')
  
  if (urlParams.has('xpid')) {
    //sessionStorage.setItem(ipId, urlParams.get('xpid'))
    ipId = urlParams.get('xpid')
  }

  if (urlParams.has('authToken')) {
    //sessionStorage.setItem(authToken, urlParams.get('authToken'))
    authToken = urlParams.get('authToken')
  }

  WebXPanel.initialize(WebXPanelConfigParams) 
}