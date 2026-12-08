import { computed, ref } from 'vue';
import { defineStore } from 'pinia';
import { fetchDeviceRecords } from '~/utils/fetch';
import { getSignalColor } from '~/utils/signal';
import type { ConnectionState, DashboardMode, DeviceRecord, SignalState } from '~/types/device';

const POLL_INTERVAL_MS = 3_000;
const STALE_AFTER_MS = 15_000;
const DEMO_PHASE_INTERVAL_MS = 5_000;

const DEMO_PHASES: SignalState[] = [
    { light1: 'RED', light2: 'RED' },
    { light1: 'RED', light2: 'GREEN' },
    { light1: 'RED', light2: 'YELLOW' },
    { light1: 'RED', light2: 'RED' },
    { light1: 'GREEN', light2: 'RED' },
    { light1: 'YELLOW', light2: 'RED' },
];

export const useDashboardStore = defineStore('dashboard', () => {
    const config = useRuntimeConfig();
    const mode = ref<DashboardMode>('live');
    const devices = ref<DeviceRecord[]>([]);
    const selectedId = ref('');
    const loading = ref(true);
    const refreshing = ref(false);
    const error = ref('');
    const lastChecked = ref<number | null>(null);
    // Keep initial SSR and hydration output deterministic; set the real clock on mount.
    const now = ref(0);

    let pollTimer: ReturnType<typeof setInterval> | undefined;
    let clockTimer: ReturnType<typeof setInterval> | undefined;
    let requestController: AbortController | undefined;

    const selectedDevice = computed<DeviceRecord | null>(() => {
        if (mode.value === 'demo') {
            const phaseStartedAt = Math.floor(now.value / DEMO_PHASE_INTERVAL_MS) * DEMO_PHASE_INTERVAL_MS;
            const phaseIndex = Math.floor(now.value / DEMO_PHASE_INTERVAL_MS) % DEMO_PHASES.length;

            return {
                device_id: 'demo-traffic-light-1',
                state: DEMO_PHASES[phaseIndex] ?? DEMO_PHASES[0]!,
                updated_at: new Date(phaseStartedAt).toISOString(),
            };
        }

        return devices.value.find((device) => device.device_id === selectedId.value) ?? null;
    });

    const isDemo = computed(() => mode.value === 'demo');
    const state = computed<SignalState>(() => selectedDevice.value?.state ?? {});
    const updatedAt = computed(() => selectedDevice.value?.updated_at);
    const isStale = computed(() => {
        if (isDemo.value || !selectedDevice.value) return false;
        const timestamp = updatedAt.value ? new Date(updatedAt.value).getTime() : Number.NaN;
        return !Number.isFinite(timestamp) || now.value - timestamp > STALE_AFTER_MS;
    });
    const connectionState = computed<ConnectionState>(() => {
        if (isDemo.value) return 'demo';
        if (error.value) return 'error';
        if (lastChecked.value === null) return 'connecting';
        if (!selectedDevice.value) return 'connected';
        return isStale.value ? 'stale' : 'connected';
    });
    const knownPhases = computed(() =>
        [state.value.light1, state.value.light2]
            .filter((value) => getSignalColor(value) !== 'unknown').length,
    );

    async function refresh(isInitial = false): Promise<void> {
        if (mode.value !== 'live') return;

        requestController?.abort();
        const controller = new AbortController();
        requestController = controller;
        if (isInitial) loading.value = true;
        else refreshing.value = true;

        try {
            const result = await fetchDeviceRecords(config.public.apiUrl, controller.signal);
            if (requestController !== controller) return;

            if (result.error !== undefined) {
                if (result.error.name !== 'AbortError') error.value = result.error.message;
            } else {
                devices.value = result.data;
                selectedId.value = result.data.some((device) => device.device_id === selectedId.value)
                    ? selectedId.value
                    : result.data[0]?.device_id ?? '';
                error.value = '';
                lastChecked.value = Date.now();
            }
        } catch (fetchError: unknown) {
            if (requestController === controller && fetchError instanceof Error) {
                error.value = fetchError.message;
            }
        } finally {
            if (requestController === controller) {
                loading.value = false;
                refreshing.value = false;
            }
        }
    }

    function startPolling(): void {
        if (mode.value !== 'live') return;
        if (pollTimer) clearInterval(pollTimer);
        lastChecked.value = null;
        loading.value = true;
        void refresh(true);
        pollTimer = setInterval(() => void refresh(), POLL_INTERVAL_MS);
    }

    function stopPolling(): void {
        if (pollTimer) clearInterval(pollTimer);
        pollTimer = undefined;
        requestController?.abort();
        requestController = undefined;
        refreshing.value = false;
    }

    function startClock(): void {
        if (clockTimer) return;
        now.value = Date.now();
        clockTimer = setInterval(() => {
            now.value = Date.now();
        }, 1_000);
    }

    function stop(): void {
        stopPolling();
        if (clockTimer) clearInterval(clockTimer);
        clockTimer = undefined;
    }

    function setMode(nextMode: DashboardMode): void {
        if (mode.value === nextMode) return;
        mode.value = nextMode;

        if (nextMode === 'demo') {
            stopPolling();
            loading.value = false;
            error.value = '';
            return;
        }

        startPolling();
    }

    function start(): void {
        startClock();
        if (mode.value === 'live') startPolling();
    }

    return {
        connectionState,
        devices,
        error,
        isDemo,
        knownPhases,
        lastChecked,
        loading,
        mode,
        now,
        refreshing,
        selectedDevice,
        selectedId,
        setMode,
        start,
        state,
        stop,
        updatedAt,
        refresh,
    };
});
