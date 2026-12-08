<script setup lang="ts">
defineProps<{
    isDemo: boolean;
}>();
</script>

<template>
    <footer class="mt-[22px] flex h-16 items-center justify-between border-t border-[#e4e7e1] font-[family-name:'Manrope',sans-serif] text-[10px] font-extrabold tracking-[.12em] text-[#4a5148] max-[760px]:mt-[18px]">
        <span>SIGNAL<span class="text-[#8abd5c]">.</span> <span class="ml-2 font-sans text-[10px] font-normal tracking-normal text-[#9a9f96] max-[440px]:hidden">Intersection intelligence</span></span>
        <span class="font-mono text-[8px] tracking-[.11em] text-[#9a9f96] max-[760px]:text-[7px]">READ-ONLY MONITOR <span class="mx-[5px] text-[#86ad6c]">●</span> {{ isDemo ? 'DEMO PREVIEW' : 'ESP32' }}</span>
    </footer>
</template>
