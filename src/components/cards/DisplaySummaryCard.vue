<script setup>
import { useRouter } from 'vue-router'
import { useDisplaysStore } from '@/stores/displaysStore'
import CardBase from './CardBase.vue'
import VueApexCharts from 'vue3-apexcharts'
import StatusLabel from '../elements/StatusLabel.vue'

const displaysStore = useDisplaysStore()
const router = useRouter()
const chartOptions = {
  stroke: {
    show: false,
  },
  dataLabels: {
    enabled: false,
  },
  chart: {
    id: 'vuechart-example',
    type: 'donut',
  },
  colors: ['var(--clr-surface-a20)', 'var(--clr-ok-a0)'],
  legend: {
    show: false,
  },
}

const onGoToControls = () => {
  router.push({ path: '/videoControl' })
}
</script>

<template>
  <CardBase
    header-icon="fa fa-tv"
    header-title="Displays"
    button-label="Go to Controls"
    :show-button="true"
    @button-click="onGoToControls"
  >
    <div class="flex width-100 gap-20 align-center">
      <div class="flex width-100 flex-column gap-20 align-center">
        <h2 class="light">Connection Status</h2>
        <VueApexCharts
          width="200px"
          :options="{ ...chartOptions, labels: ['Offline', 'Online'] }"
          :series="[displaysStore.offlineDisplays.length, displaysStore.onlineDisplays.length]"
        ></VueApexCharts>
        <StatusLabel :status="true" />
        <StatusLabel offline-color="bg-surface-a20" />
      </div>

      <div class="flex flex-column gap-20 align-center width-100">
        <h2 class="light">Power Status</h2>
        <VueApexCharts
          width="200px"
          :options="{ ...chartOptions, labels: ['Off', 'On'] }"
          :series="[
            displaysStore.displaysPoweredOff.length,
            displaysStore.displaysPoweredOn.length,
          ]"
        ></VueApexCharts>
        <StatusLabel :status="true" positive-label="Power On" />
        <StatusLabel offline-color="bg-surface-a20" negative-label="Power Off" />
      </div>
    </div>
  </CardBase>
</template>
