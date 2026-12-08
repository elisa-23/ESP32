<script setup lang="ts">
import type { DashboardMode, DeviceRecord } from '~/types/device';

defineProps<{
    devices: DeviceRecord[];
    mode: DashboardMode;
    selectedId: string;
    refreshing: boolean;
    isDemo: boolean;
}>();

const emit = defineEmits<{
    'update:mode': [mode: DashboardMode];
    'update:selectedId': [deviceId: string];
    refresh: [];
}>();

function onDeviceChange(event: Event): void {
    emit('update:selectedId', (event.currentTarget as HTMLSelectElement).value);
}
</script>

<template>
    <div class="section-heading flex items-end justify-between">
        <div>
            <div class="kicker kicker--dark">MONITORING</div>
            <h1 id="overview-title">Intersection overview</h1>
        </div>

        <div class="section-controls flex items-center">
            <div class="mode-switch" role="group" aria-label="Dashboard mode">
                <button
                    class="mode-button transition-colors duration-200"
                    :class="{ 'is-selected': isDemo }"
                    type="button"
                    :aria-pressed="isDemo"
                    @click="emit('update:mode', 'demo')"
                >
                    Demo
                </button>
                <button
                    class="mode-button transition-colors duration-200"
                    :class="{ 'is-selected': !isDemo }"
                    type="button"
                    :aria-pressed="!isDemo"
                    @click="emit('update:mode', 'live')"
                >
                    Live device
                </button>
            </div>

            <label v-if="devices.length > 1" class="device-select-wrap">
                <span class="sr-only">Select device</span>
                <select
                    :value="selectedId"
                    @change="onDeviceChange"
                >
                    <option v-for="device in devices" :key="device.device_id" :value="device.device_id">
                        {{ device.device_id }}
                    </option>
                </select>
            </label>

            <button
                class="refresh-button"
                type="button"
                :disabled="refreshing || isDemo"
                @click="emit('refresh')"
            >
                <AppIcon name="refresh" :size="15" :class="{ spin: refreshing }" />
                <span>Refresh</span>
            </button>
        </div>
    </div>
</template>
