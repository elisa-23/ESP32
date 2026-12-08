<script setup lang="ts">
useHead({
    title: 'Signal — Traffic Monitor',
    meta: [
        { name: 'description', content: 'Live monitoring for your ESP32 traffic-light system.' },
        { name: 'theme-color', content: '#f6f7f4' },
    ],
    link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap' },
    ],
});
</script>

<template>
    <NuxtPage />
</template>
