<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';
import DashboardControls from '~/components/DashboardControls.vue';
import DashboardFooter from '~/components/DashboardFooter.vue';
import DashboardHeader from '~/components/DashboardHeader.vue';
import DashboardNotice from '~/components/DashboardNotice.vue';
import DashboardSummary from '~/components/DashboardSummary.vue';
import DeviceStatusBanner from '~/components/DeviceStatusBanner.vue';
import SignalCard from '~/components/SignalCard.vue';
import { useDashboardStore } from '~/stores/dashboard';
import { formatTimestamp } from '~/utils/time';

const dashboard = useDashboardStore();

onMounted(dashboard.start);
onUnmounted(dashboard.stop);
</script>

<template>
    <main class="mx-auto min-h-screen w-full max-w-[1440px] bg-[#f6f7f4] px-[6.1%] font-[family-name:'DM_Sans',sans-serif] text-[#20241f] antialiased max-[760px]:px-[5%]">
        <DashboardHeader :connection-state="dashboard.connectionState" :is-demo="dashboard.isDemo" />

        <section class="w-full py-[39px] pb-[18px]" aria-labelledby="overview-title">
            <DashboardControls
                :mode="dashboard.mode"
                :selected-id="dashboard.selectedId"
                :devices="dashboard.devices"
                :refreshing="dashboard.refreshing"
                :is-demo="dashboard.isDemo"
                @update:mode="dashboard.setMode"
                @update:selected-id="dashboard.selectedId = $event"
                @refresh="dashboard.refresh()"
            />

            <DashboardNotice
                v-if="dashboard.isDemo"
                variant="demo"
                title="Simulated preview · no hardware connected"
                message="The lights are cycling sample data only. Choose Live device when you want to view actual API telemetry."
            />
            <DashboardNotice
                v-else-if="dashboard.error"
                variant="error"
                title="Couldn’t reach the device API"
                :message="`${dashboard.error}. Check that Django is running and the API URL is correct.`"
            />

            <div v-if="dashboard.loading" class="flex h-[190px] flex-col items-center justify-center gap-3 rounded-[10px] border border-dashed border-[#dfe4dc] bg-[#fbfcfa] text-[11px] text-[#8b9188]" role="status">
                <span class="size-[21px] animate-spin rounded-full border-2 border-[#e2e8de] border-t-[#6a9160]" />
                <span>Connecting to Django and loading device data…</span>
            </div>
            <div v-else-if="!dashboard.selectedDevice && dashboard.error" class="flex h-[190px] flex-col items-center justify-center gap-3 rounded-[10px] border border-dashed border-[#dfe4dc] bg-[#fbfcfa] text-[11px] text-[#8b9188]">
                <div class="grid size-[42px] place-items-center rounded-full bg-[#eff3eb] text-[#71866a]"><AppIcon name="wifi-off" :size="23" /></div>
                <strong class="mt-px font-[family-name:'Manrope',sans-serif] text-[13px] font-semibold text-[#51594f]">Device data unavailable</strong>
                <span>Reconnect the API to load the latest intersection state.</span>
            </div>
            <div v-else-if="!dashboard.selectedDevice" class="flex h-[190px] flex-col items-center justify-center gap-3 rounded-[10px] border border-dashed border-[#dfe4dc] bg-[#fbfcfa] text-[11px] text-[#8b9188]">
                <div class="grid size-[42px] place-items-center rounded-full bg-[#eff3eb] text-[#71866a]"><AppIcon name="radio" :size="23" /></div>
                <strong class="mt-px font-[family-name:'Manrope',sans-serif] text-[13px] font-semibold text-[#51594f]">No device data yet</strong>
                <span>When the ESP32 publishes telemetry, it will appear here.</span>
            </div>
            <template v-else>
                <DeviceStatusBanner
                    :device-id="dashboard.selectedDevice.device_id"
                    :connection-state="dashboard.connectionState"
                    :updated-at="dashboard.updatedAt"
                    :now="dashboard.now"
                    :is-demo="dashboard.isDemo"
                />

                <div class="grid grid-cols-2 gap-[13px] max-[760px]:grid-cols-1">
                    <SignalCard title="Light 01" :state="dashboard.state.light1" :is-demo="dashboard.isDemo" />
                    <SignalCard title="Light 02" :state="dashboard.state.light2" :is-demo="dashboard.isDemo" />
                </div>

                <DashboardSummary
                    :known-phases="dashboard.knownPhases"
                    :is-demo="dashboard.isDemo"
                    :updated-at="dashboard.updatedAt"
                />
            </template>

            <div class="flex items-center gap-2 pt-[17px] px-0.5 text-[10px] text-[#999e96] max-[440px]:gap-[6px] max-[440px]:text-[9px]">
                <span class="size-[5px] rounded-full bg-[#75ae58] shadow-[0_0_0_3px_#75ae581c]" />
                {{ dashboard.isDemo ? 'Sample signals cycle automatically' : 'Updates automatically every 3 seconds' }}
                <span class="text-[#c2c6bf]">·</span>
                {{ dashboard.isDemo
                    ? 'Not connected to hardware'
                    : `Last checked ${dashboard.lastChecked ? formatTimestamp(new Date(dashboard.lastChecked).toISOString()) : '—'}` }}
            </div>
        </section>

        <DashboardFooter :is-demo="dashboard.isDemo" />
    </main>
</template>
