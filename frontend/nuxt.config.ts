import tailwindcss from '@tailwindcss/vite';

const apiTarget = process.env.DJANGO_API_TARGET || 'http://127.0.0.1:8000';
const tailwindPlugin = tailwindcss() as never;

export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    devtools: { enabled: true },
    srcDir: 'app/',
    css: ['~/assets/main.css'],
    modules: ['@pinia/nuxt'],
    vite: {
        plugins: [tailwindPlugin],
        server: {
            proxy: {
                '/api': {
                    target: apiTarget,
                    changeOrigin: true,
                },
            },
        },
    },
    runtimeConfig: {
        djangoApiBaseUrl: apiTarget,
        public: {
            backend: process.env.NUXT_PUBLIC_BACKEND || '',
            apiUrl: process.env.NUXT_PUBLIC_API_URL || '/api/device-state/device-state/',
        },
    },
    typescript: {
        strict: true,
        typeCheck: false,
    },
});
