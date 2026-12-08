<script setup lang="ts">
withDefaults(defineProps<{
    name: 'activity' | 'arrow-down' | 'clock' | 'radio' | 'refresh' | 'wifi' | 'wifi-off';
    size?: number;
    strokeWidth?: number;
}>(), {
    size: 18,
    strokeWidth: 1.8,
});
</script>

<template>
    <svg
        :width="size"
        :height="size"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        :stroke-width="strokeWidth"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        focusable="false"
    >
        <template v-if="name === 'activity'">
            <path d="M3 12h4l3-8 4 16 3-8h4" />
        </template>
        <template v-else-if="name === 'arrow-down'">
            <path d="M12 3v12" />
            <path d="m7 10 5 5 5-5" />
            <path d="M5 21h14" />
        </template>
        <template v-else-if="name === 'clock'">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
        </template>
        <template v-else-if="name === 'radio'">
            <rect x="3" y="7" width="18" height="13" rx="2" />
            <path d="m7 7 3-4" />
            <circle cx="8" cy="13.5" r="2" />
            <path d="M14 12h4M14 16h4" />
        </template>
        <template v-else-if="name === 'refresh'">
            <path d="M20 7v5h-5" />
            <path d="M4 17v-5h5" />
            <path d="M5.6 9a7 7 0 0 1 11.6-2L20 12M4 12l2.8 5a7 7 0 0 0 11.6-2" />
        </template>
        <template v-else-if="name === 'wifi'">
            <path d="M5 12.5a11 11 0 0 1 14 0" />
            <path d="M8.5 16a5.5 5.5 0 0 1 7 0" />
            <path d="M12 20h.01" />
            <path d="M2 9a16 16 0 0 1 20 0" />
        </template>
        <template v-else>
            <path d="M5 12.5a11 11 0 0 1 10-2" />
            <path d="M8.5 16a5.5 5.5 0 0 1 4-1.5" />
            <path d="M12 20h.01" />
            <path d="m3 3 18 18" />
        </template>
    </svg>
</template>
