<script setup lang="ts">
import { formatTimestamp } from '~/utils/time';

defineProps<{
    knownPhases: number;
    isDemo: boolean;
    updatedAt?: string;
}>();
</script>

<template>
    <div class="mt-[13px] grid grid-cols-2 gap-[13px] max-[760px]:grid-cols-1">
        <div class="flex h-[70px] items-center gap-[11px] rounded-[9px] border border-[#e4e7e1] bg-[#fcfdfa] px-[15px] py-[11px] max-[760px]:h-[65px]">
            <span class="grid size-[30px] shrink-0 place-items-center rounded-lg border border-[#e5e9e2] bg-[#f5f7f2] text-[#708268]"><AppIcon name="activity" :size="16" /></span>
            <span class="flex flex-col gap-[5px]">
                <small class="font-mono text-[8px] tracking-[.11em] text-[#969c92]">ACTIVE SIGNALS</small>
                <strong class="font-[family-name:'Manrope',sans-serif] text-xs font-semibold text-[#3a4139]">{{ knownPhases }} <em class="font-medium not-italic text-[#a1a69e]">/ 2</em></strong>
            </span>
            <span class="ml-auto font-mono text-[8px] tracking-[.11em] text-[#a1a69e] max-[440px]:text-[7px]">PHASES KNOWN</span>
        </div>
        <div class="flex h-[70px] items-center gap-[11px] rounded-[9px] border border-[#e4e7e1] bg-[#fcfdfa] px-[15px] py-[11px] max-[760px]:h-[65px]">
            <span class="grid size-[30px] shrink-0 place-items-center rounded-lg border border-[#e5e9e2] bg-[#f5f7f2] text-[#708268]"><AppIcon name="arrow-down" :size="16" /></span>
            <span class="flex flex-col gap-[5px]">
                <small class="font-mono text-[8px] tracking-[.11em] text-[#969c92]">{{ isDemo ? 'PHASE STARTED' : 'LAST SYNCED' }}</small>
                <strong class="font-[family-name:'Manrope',sans-serif] text-xs font-semibold text-[#3a4139]">{{ formatTimestamp(updatedAt) }}</strong>
            </span>
            <span class="ml-auto font-mono text-[8px] tracking-[.11em] text-[#a1a69e] max-[440px]:text-[7px]">{{ isDemo ? 'SAMPLE CYCLE · 5S' : 'AUTO REFRESH · 3S' }}</span>
        </div>
    </div>
</template>
