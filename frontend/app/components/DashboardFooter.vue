<script setup lang="ts">
defineProps<{
    isDemo: boolean;
}>();
</script>

<template>
    <footer class="footer">
        <span>SIGNAL<span class="brand-period">.</span> <span class="footer-copy">Intersection intelligence</span></span>
        <span>READ-ONLY MONITOR <span class="footer-dot">●</span> {{ isDemo ? 'DEMO PREVIEW' : 'ESP32' }}</span>
    </footer>
</template>
