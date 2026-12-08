export type DashboardMode = 'demo' | 'live';

export type ConnectionState = 'demo' | 'connecting' | 'connected' | 'error' | 'stale';

export type SignalColor = 'red' | 'yellow' | 'green' | 'unknown';

export interface SignalState {
    light1?: string;
    light2?: string;
}

export interface DeviceRecord {
    device_id: string;
    state: SignalState;
    updated_at?: string;
}

export type ApiRecord = Record<string, unknown>;
