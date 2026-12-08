<script setup lang="ts">
import { formatTimestamp } from '~/utils/time';

defineProps<{
    knownPhases: number;
    isDemo: boolean;
    updatedAt?: string;
}>();
</script>

<template>
    <div class="summary-row">
        <div class="summary-card">
            <span class="summary-icon"><AppIcon name="activity" :size="16" /></span>
            <span class="summary-copy">
                <small>ACTIVE SIGNALS</small>
                <strong>{{ knownPhases }} <em>/ 2</em></strong>
            </span>
            <span class="summary-side">PHASES KNOWN</span>
        </div>
        <div class="summary-card">
            <span class="summary-icon"><AppIcon name="arrow-down" :size="16" /></span>
            <span class="summary-copy">
                <small>{{ isDemo ? 'PHASE STARTED' : 'LAST SYNCED' }}</small>
                <strong>{{ formatTimestamp(updatedAt) }}</strong>
            </span>
            <span class="summary-side">{{ isDemo ? 'SAMPLE CYCLE · 5S' : 'AUTO REFRESH · 3S' }}</span>
        </div>
    </div>
</template>
