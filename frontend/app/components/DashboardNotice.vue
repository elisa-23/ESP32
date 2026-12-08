<script setup lang="ts">
defineProps<{
    variant: 'demo' | 'error';
    title: string;
    message: string;
}>();
</script>

<template>
    <div
        class="mb-[13px] flex items-start gap-[11px] rounded-lg border px-[15px] py-[13px]"
        :class="variant === 'demo'
            ? 'border-[#e1e9d5] bg-[#f5f8ee] text-[#718458]'
            : 'border-[#f1d8d4] bg-[#fff9f8] text-[#b45449]'"
        role="status"
    >
        <AppIcon v-if="variant === 'demo'" class="mt-px shrink-0" name="activity" :size="17" />
        <AppIcon v-else class="mt-px shrink-0" name="wifi-off" :size="17" />
        <div class="grid gap-[3px]">
            <strong class="text-[11px]">{{ title }}</strong>
            <span class="text-[10px]" :class="variant === 'demo' ? 'text-[#78856c]' : 'text-[#97736e]'">{{ message }}</span>
        </div>
    </div>
</template>
