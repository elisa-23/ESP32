<script setup lang="ts">
import { computed } from 'vue';
import { getSignalColor } from '~/utils/signal';

const props = defineProps<{
    title: string;
    state: unknown;
    isDemo: boolean;
}>();

const activeColor = computed(() => getSignalColor(props.state));
const stateLabel = computed(() => {
    if (typeof props.state === 'string') return props.state;
    return props.state == null ? 'UNKNOWN' : String(props.state);
});
const signalColors = ['red', 'yellow', 'green'] as const;
</script>

<template>
    <article class="light-card">
        <div class="light-card__heading">
            <div>
                <span class="eyebrow">{{ isDemo ? 'DEMO SIGNAL' : 'SIGNAL GROUP' }}</span>
                <h3>{{ title }}</h3>
            </div>
            <span :class="`state-pill state-pill--${activeColor}`">
                <span class="state-pill__dot" />
                {{ stateLabel }}
            </span>
        </div>

        <div class="signal-housing" :aria-label="`${title}: ${stateLabel}`">
            <span
                v-for="color in signalColors"
                :key="color"
                :class="[
                    'signal-lamp',
                    `signal-lamp--${color}`,
                    { 'is-active': activeColor === color },
                ]"
                aria-hidden="true"
            />
        </div>

        <div class="light-card__footer">
            <span class="signal-label">
                <span :class="`mini-dot mini-dot--${activeColor}`" />
                {{ activeColor === 'unknown' ? 'Awaiting signal' : `${activeColor[0]?.toUpperCase()}${activeColor.slice(1)} phase` }}
            </span>
            <span class="hardware-tag">{{ isDemo ? 'SIMULATED' : 'ESP32 NODE' }}</span>
        </div>
    </article>
</template>
