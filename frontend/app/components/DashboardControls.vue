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
    <div class="mb-[21px] flex items-end justify-between max-[440px]:flex-col max-[440px]:items-start max-[440px]:gap-3">
        <div>
            <div class="flex items-center gap-2.5 font-mono text-[9px] tracking-[.11em] text-[#839079]">MONITORING</div>
            <h1 id="overview-title" class="mt-1.75 mb-0 font-[family-name:'Manrope',sans-serif] text-[22px] font-bold tracking-[-.045em] max-[760px]:text-[19px]">Intersection overview</h1>
        </div>

        <div class="flex items-center gap-[9px] max-[440px]:w-full max-[440px]:justify-between">
            <div class="inline-flex items-center gap-0.5 rounded-lg border border-[#e2e5df] bg-[#eef0ec] p-[3px]" role="group" aria-label="Dashboard mode">
                <button
                    class="h-[30px] cursor-pointer rounded-md border-0 bg-transparent px-2.5 text-[10px] font-semibold whitespace-nowrap text-[#737b70] transition-colors duration-200 hover:text-[#30392f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#347b53] max-[440px]:px-2 max-[440px]:text-[9px]"
                    :class="{ 'bg-[#fcfdfa] text-[#334432] shadow-[0_1px_3px_#20241f1c]': isDemo }"
                    type="button"
                    :aria-pressed="isDemo"
                    @click="emit('update:mode', 'demo')"
                >
                    Demo
                </button>
                <button
                    class="h-[30px] cursor-pointer rounded-md border-0 bg-transparent px-2.5 text-[10px] font-semibold whitespace-nowrap text-[#737b70] transition-colors duration-200 hover:text-[#30392f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#347b53] max-[440px]:px-2 max-[440px]:text-[9px]"
                    :class="{ 'bg-[#fcfdfa] text-[#334432] shadow-[0_1px_3px_#20241f1c]': !isDemo }"
                    type="button"
                    :aria-pressed="!isDemo"
                    @click="emit('update:mode', 'live')"
                >
                    Live device
                </button>
            </div>

                <label v-if="devices.length > 1">
                <span class="sr-only">Select device</span>
                <select
                    class="h-[38px] rounded-[7px] border border-[#e2e5df] bg-[#fbfcfa] px-3 text-[11px] text-[#555d53] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#347b53] max-[440px]:px-[9px]"
                    :value="selectedId"
                    @change="onDeviceChange"
                >
                    <option v-for="device in devices" :key="device.device_id" :value="device.device_id">
                        {{ device.device_id }}
                    </option>
                </select>
            </label>

            <button
                class="flex h-[38px] cursor-pointer items-center gap-2 rounded-[7px] border border-[#e2e5df] bg-[#fbfcfa] px-3 text-[11px] text-[#555d53] transition-colors hover:border-[#cfd6cb] hover:bg-[#f0f3ed] disabled:cursor-default disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#347b53] max-[440px]:px-[9px]"
                type="button"
                :disabled="refreshing || isDemo"
                @click="emit('refresh')"
            >
                <AppIcon name="refresh" :size="15" :class="{ 'animate-spin': refreshing }" />
                <span>Refresh</span>
            </button>
        </div>
    </div>
</template>
