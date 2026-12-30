<script setup>
import { onBeforeMount, ref } from 'vue'
import { useSystemInfoStore } from '@/stores/systemInfoStore'
import { ipId, hostId, authToken } from '@/plugins/crestronCom/crestronXpanel'
import logo from '@/assets/logo.png'

const systemInfoStore = useSystemInfoStore()
const xpanelId = ref()
const host = ref()
const userAuthToken = ref()

onBeforeMount(() => {
  xpanelId.value = ipId
  host.value = hostId
  userAuthToken.value = authToken
})
</script>

<template>
  <nav>
    <img :src="logo" class="logo" alt="company logo" />

    <ul class="width-100">
      <li v-for="item in systemInfoStore.supportedRoutes" :key="item.path">
        <router-link :to="item.path" class="nav-link nav-button" active-class="nav-button-active">
          <i :class="item.icon"></i>
          {{ item.name }}
        </router-link>
      </li>
      <li v-if="xpanelId && host">
        <a :href="`https://${host}/web-app/index.html?host=${host}&ipid=${xpanelId}&authToken=${userAuthToken}`" target="_blank"
          class="nav-link nav-button" active-class="nav-button-active">
          <i class="fa fa-external-link"></i>
          UI Emulator
        </a>
      </li>
    </ul>
  </nav>
</template>
