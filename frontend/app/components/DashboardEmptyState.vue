<script setup lang="ts">
withDefaults(defineProps<{
    icon: 'radio' | 'wifi-off';
    title: string;
    message: string;
}>(), {
    icon: 'radio',
});
</script>

<template>
    <div class="flex h-47.5 flex-col items-center justify-center gap-3 rounded-[10px] border border-dashed border-[#dfe4dc] bg-[#fbfcfa] text-[11px] text-[#8b9188]" role="status">
        <span class="grid size-10.5 place-items-center rounded-full bg-[#eff3eb] text-[#71866a]">
            <AppIcon :name="icon" :size="23" />
        </span>
        <strong class="mt-px font-['Manrope',sans-serif] text-[13px] font-semibold text-[#51594f]">{{ title }}</strong>
        <span>{{ message }}</span>
    </div>
</template>
