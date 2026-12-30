import { endpointHook, sendGet } from "../api/apiHooks";

export function sendEndpointConfigQuery() {
    sendGet('CONFIG', {}, endpointHook)
}