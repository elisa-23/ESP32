<script setup lang="ts">
defineProps<{
    isDemo: boolean;
}>();
</script>

<template>
    <footer class="mt-5.5 flex h-16 items-center justify-between border-t border-[#e4e7e1] font-['Manrope',sans-serif] text-[10px] font-extrabold tracking-[.12em] text-[#4a5148] max-[760px]:mt-4.5">
        <span>SIGNAL<span class="text-[#8abd5c]">.</span> <span class="ml-2 font-sans text-[10px] font-normal tracking-normal text-[#9a9f96] max-[440px]:hidden">Intersection intelligence</span></span>
        <span class="font-mono text-[8px] tracking-[.11em] text-[#9a9f96] max-[760px]:text-[7px]">READ-ONLY MONITOR <span class="mx-1.25 text-[#86ad6c]" aria-hidden="true">●</span> {{ isDemo ? 'DEMO PREVIEW' : 'ESP32' }}</span>
    </footer>
</template>
