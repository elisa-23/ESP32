<script setup lang="ts">
import { computed } from 'vue';
import type { ConnectionState } from '~/types/device';
import { elapsedLabel } from '~/utils/time';

const props = defineProps<{
    deviceId: string;
    isDemo: boolean;
    connectionState: ConnectionState;
    updatedAt?: string;
    now: number;
}>();

const telemetryStatus = computed(() => {
    if (props.isDemo) return 'Simulated';
    if (props.connectionState === 'connected') return 'Receiving';
    if (props.connectionState === 'connecting') return 'Connecting';
    if (props.connectionState === 'error') return 'Unavailable';
    return 'No recent data';
});
</script>

<template>
    <div class="device-banner">
        <div class="device-banner__identity">
            <span class="device-icon"><AppIcon name="radio" :size="17" /></span>
            <div>
                <span class="eyebrow">{{ isDemo ? 'SIMULATED DEVICE' : 'CONNECTED DEVICE' }}</span>
                <strong>{{ deviceId }}</strong>
            </div>
        </div>

        <div class="device-banner__meta">
            <div class="meta-item">
                <span class="meta-icon"><AppIcon name="clock" :size="15" /></span>
                <span>
                    <small>LAST UPDATE</small>
                    <strong>{{ elapsedLabel(updatedAt, now) }}</strong>
                </span>
            </div>
            <span class="meta-divider" />
            <div class="meta-item">
                <span class="meta-icon">
                    <AppIcon v-if="isDemo" name="activity" :size="15" />
                    <AppIcon v-else name="wifi" :size="15" />
                </span>
                <span>
                    <small>TELEMETRY</small>
                    <strong>{{ telemetryStatus }}</strong>
                </span>
            </div>
        </div>
    </div>
</template>
