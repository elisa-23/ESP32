<script setup lang="ts">
import { computed } from 'vue';
import { getSignalColor } from '~/utils/signal';
import type { SignalColor } from '~/types/device';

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
const pillClasses: Record<SignalColor, string> = {
    red: 'bg-[#fbefed] text-[#b24c42]',
    yellow: 'bg-[#fbf5e7] text-[#9e7520]',
    green: 'bg-[#edf5ee] text-[#4d8056]',
    unknown: 'bg-[#f0f2ed] text-[#777e74]',
};
const dotClasses: Record<SignalColor, string> = {
    red: 'bg-[#dc6254]',
    yellow: 'bg-[#dcae42]',
    green: 'bg-[#62a36a]',
    unknown: 'bg-[#b3b8b0]',
};
const lampClasses = {
    red: {
        inactive: 'bg-[#f1d7d3]',
        active: 'bg-[#dc6154] shadow-[0_0_20px_#dc615442,inset_0_1px_5px_#fff5]',
    },
    yellow: {
        inactive: 'bg-[#f2e7cb]',
        active: 'bg-[#dfb341] shadow-[0_0_20px_#dfb34142,inset_0_1px_5px_#fff5]',
    },
    green: {
        inactive: 'bg-[#d8e8d9]',
        active: 'bg-[#65a570] shadow-[0_0_20px_#65a57042,inset_0_1px_5px_#fff5]',
    },
};
</script>

<template>
    <article class="min-h-54.75 rounded-[10px] border border-[#e4e7e1] bg-[#fcfdfa] px-4.75 pt-4.25 pb-3.25 max-[760px]:min-h-51.25">
        <div class="flex items-start justify-between">
            <div>
                <span class="mb-1.25 block font-mono text-[8px] tracking-[.11em] text-[#9a9f96]">{{ isDemo ? 'DEMO SIGNAL' : 'SIGNAL GROUP' }}</span>
                <h3 class="m-0 font-['Manrope',sans-serif] text-[15px] font-semibold tracking-tight">{{ title }}</h3>
            </div>
            <span class="flex items-center gap-1.75 rounded-full px-2.25 py-1.5 font-mono text-[10px] uppercase" :class="pillClasses[activeColor]">
                <span class="size-1.5 rounded-full" :class="dotClasses[activeColor]" />
                {{ stateLabel }}
            </span>
        </div>

        <div class="flex h-29.25 items-center justify-center gap-3.25 max-[760px]:h-25.75" role="img" :aria-label="`${title}: ${stateLabel}`">
            <span
                v-for="color in signalColors"
                :key="color"
                class="size-10.75 rounded-full transition-all duration-300"
                :class="lampClasses[color][activeColor === color ? 'active' : 'inactive']"
                aria-hidden="true"
            />
        </div>

        <div class="flex h-7.75 items-end justify-between border-t border-[#eef0ec]">
            <span class="flex items-center gap-1.75 text-[10px] text-[#80867e]">
                <span class="size-1.5 shrink-0 rounded-full" :class="dotClasses[activeColor]" />
                {{ activeColor === 'unknown' ? 'Awaiting signal' : `${activeColor[0]?.toUpperCase()}${activeColor.slice(1)} phase` }}
            </span>
            <span class="font-mono text-[8px] tracking-[.11em] text-[#a1a69e]">{{ isDemo ? 'SIMULATED' : 'ESP32 NODE' }}</span>
        </div>
    </article>
</template>
