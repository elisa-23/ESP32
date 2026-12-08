<script setup lang="ts">
import type { ConnectionState } from '~/types/device';

defineProps<{
    connectionState: ConnectionState;
    isDemo: boolean;
}>();

const statusLabels: Record<ConnectionState, string> = {
    demo: 'Demo preview',
    connecting: 'Connecting to Django',
    connected: 'Django connected',
    error: 'API unavailable',
    stale: 'Django connected · signal stale',
};
</script>

<template>
    <header class="topbar flex items-center justify-between">
        <a class="brand" href="#overview-title" aria-label="Go to intersection overview">
            <span class="brand-mark"><AppIcon name="activity" :size="19" :stroke-width="2.2" /></span>
            <span>SIGNAL<span class="brand-period">.</span></span>
        </a>

        <div class="topbar__right">
            <span class="topbar-label">{{ isDemo ? 'NO DEVICE REQUIRED' : 'ESP32 TRAFFIC SYSTEM' }}</span>
            <span :class="`connection-chip connection-chip--${connectionState}`">
                <span class="connection-chip__dot" />
                {{ statusLabels[connectionState] }}
            </span>
        </div>
    </header>
</template>
