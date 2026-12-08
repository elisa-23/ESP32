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
    <div class="mb-[13px] flex min-h-[77px] items-center justify-between rounded-[10px] border border-[#e4e7e1] bg-[#fcfdfa] px-[19px] py-[15px] max-[760px]:flex-col max-[760px]:items-start max-[760px]:gap-[18px]">
        <div class="flex items-center gap-3">
            <span class="grid size-9 place-items-center rounded-lg border border-[#e5e9e2] bg-[#f5f7f2] text-[#708268]"><AppIcon name="radio" :size="17" /></span>
            <div>
                <span class="mb-[5px] block font-mono text-[8px] tracking-[.11em] text-[#9a9f96]">{{ isDemo ? 'SIMULATED DEVICE' : 'CONNECTED DEVICE' }}</span>
                <strong class="font-mono text-xs font-semibold text-[#333a32]">{{ deviceId }}</strong>
            </div>
        </div>

        <div class="flex items-center gap-[19px] max-[760px]:w-full max-[760px]:justify-start max-[440px]:gap-[10px]">
            <div class="flex items-center gap-[9px] max-[440px]:gap-[6px]">
                <span class="grid size-[30px] place-items-center rounded-full border border-[#e5e9e2] text-[#708268]"><AppIcon name="clock" :size="15" /></span>
                <span>
                    <small class="mb-1 block font-mono text-[8px] tracking-[.11em] text-[#999e95] max-[440px]:text-[7px]">LAST UPDATE</small>
                    <strong class="block text-[10px] font-semibold text-[#4b5449] max-[440px]:text-[9px]">{{ elapsedLabel(updatedAt, now) }}</strong>
                </span>
            </div>
            <span class="h-[31px] w-px bg-[#e4e7e1] max-[440px]:mx-px" />
            <div class="flex items-center gap-[9px] max-[440px]:gap-[6px]">
                <span class="grid size-[30px] place-items-center rounded-full border border-[#e5e9e2] text-[#708268]">
                    <AppIcon v-if="isDemo" name="activity" :size="15" />
                    <AppIcon v-else name="wifi" :size="15" />
                </span>
                <span>
                    <small class="mb-1 block font-mono text-[8px] tracking-[.11em] text-[#999e95] max-[440px]:text-[7px]">TELEMETRY</small>
                    <strong class="block text-[10px] font-semibold text-[#4b5449] max-[440px]:text-[9px]">{{ telemetryStatus }}</strong>
                </span>
            </div>
        </div>
    </div>
</template>
