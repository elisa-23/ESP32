<script setup lang="ts">
defineProps<{
    variant: 'demo' | 'error';
    title: string;
    message: string;
}>();
</script>

<template>
    <div :class="`notice notice--${variant}`" role="status">
        <AppIcon v-if="variant === 'demo'" name="activity" :size="17" />
        <AppIcon v-else name="wifi-off" :size="17" />
        <div>
            <strong>{{ title }}</strong>
            <span>{{ message }}</span>
        </div>
    </div>
</template>
