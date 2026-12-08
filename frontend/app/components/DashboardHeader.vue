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
    <header class="flex h-[82px] items-center justify-between border-b border-[#e4e7e1] max-[760px]:h-[68px]">
        <a class="flex items-center gap-2.5 font-[family-name:'Manrope',sans-serif] text-[15px] font-extrabold tracking-[.13em] text-[#20241f] no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#347b53]" href="#overview-title" aria-label="Go to intersection overview">
            <span class="grid size-[31px] place-items-center rounded-[9px] bg-[#24372c] text-[#c5f273]"><AppIcon name="activity" :size="19" :stroke-width="2.2" /></span>
            <span>SIGNAL<span class="text-[#8abd5c]">.</span></span>
        </a>

        <div class="flex items-center gap-5 max-[760px]:gap-0">
            <span class="font-mono text-[9px] tracking-[.11em] text-[#969b93] max-[760px]:hidden">{{ isDemo ? 'NO DEVICE REQUIRED' : 'ESP32 TRAFFIC SYSTEM' }}</span>
            <span
                class="flex items-center gap-2 rounded-full border border-[#e4e7e1] bg-[#fbfcfa] px-3 py-[9px] text-[11px] text-[#535a51]"
                :class="{
                    'border-[#f1d8d4] bg-[#fff9f8] text-[#b45449]': connectionState === 'error',
                    'border-[#eee3c5] bg-[#fbf6e8] text-[#806522]': connectionState === 'demo' || connectionState === 'stale',
                }"
            >
                <span
                    class="size-[7px] rounded-full bg-[#75ae58] shadow-[0_0_0_3px_#75ae581c]"
                    :class="{
                        'bg-[#d4685c] shadow-[0_0_0_3px_#d4685c1f]': connectionState === 'error',
                        'bg-[#d5a548] shadow-[0_0_0_3px_#d5a54822]': connectionState === 'demo' || connectionState === 'stale',
                    }"
                />
                {{ statusLabels[connectionState] }}
            </span>
        </div>
    </header>
</template>
