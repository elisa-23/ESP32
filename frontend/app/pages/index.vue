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
    <main class="app-shell mx-auto w-full">
        <DashboardHeader :connection-state="dashboard.connectionState" :is-demo="dashboard.isDemo" />

        <section class="dashboard-section w-full" aria-labelledby="overview-title">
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

            <div v-if="dashboard.loading" class="empty-panel" role="status">
                <span class="loader" />
                <span>Connecting to Django and loading device data…</span>
            </div>
            <div v-else-if="!dashboard.selectedDevice && dashboard.error" class="empty-panel empty-panel--empty">
                <div class="empty-icon"><AppIcon name="wifi-off" :size="23" /></div>
                <strong>Device data unavailable</strong>
                <span>Reconnect the API to load the latest intersection state.</span>
            </div>
            <div v-else-if="!dashboard.selectedDevice" class="empty-panel empty-panel--empty">
                <div class="empty-icon"><AppIcon name="radio" :size="23" /></div>
                <strong>No device data yet</strong>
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

                <div class="lights-grid">
                    <SignalCard title="Light 01" :state="dashboard.state.light1" :is-demo="dashboard.isDemo" />
                    <SignalCard title="Light 02" :state="dashboard.state.light2" :is-demo="dashboard.isDemo" />
                </div>

                <DashboardSummary
                    :known-phases="dashboard.knownPhases"
                    :is-demo="dashboard.isDemo"
                    :updated-at="dashboard.updatedAt"
                />
            </template>

            <div class="polling-note">
                <span class="polling-pulse" />
                {{ dashboard.isDemo ? 'Sample signals cycle automatically' : 'Updates automatically every 3 seconds' }}
                <span class="polling-note__divider">·</span>
                {{ dashboard.isDemo
                    ? 'Not connected to hardware'
                    : `Last checked ${dashboard.lastChecked ? formatTimestamp(new Date(dashboard.lastChecked).toISOString()) : '—'}` }}
            </div>
        </section>

        <DashboardFooter :is-demo="dashboard.isDemo" />
    </main>
</template>
