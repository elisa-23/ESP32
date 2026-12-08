import type { ApiRecord, DeviceRecord, SignalState } from '~/types/device';

export interface Success<T> {
    data: T;
    error?: never;
}

export interface Failure<E> {
    data?: never;
    error: E;
}

export type Result<T, E = Error> = Success<T> | Failure<E>;
type RequestBody = object | FormData;

async function tryCatch<T, E = Error>(promise: Promise<T>): Promise<Result<T, E>> {
    try {
        return { data: await promise };
    } catch (error: unknown) {
        return { error: error as E };
    }
}

/** Makes a request to an API endpoint and returns no payload. */
export function requestEndpoint(
    endpoint: string,
    method?: string,
    headers?: Record<string, string>,
    body?: RequestBody,
    signal?: AbortSignal,
): Promise<void>;
/** Makes a request to an API endpoint and returns its JSON response. */
export function requestEndpoint<T>(
    endpoint: string,
    method?: string,
    headers?: Record<string, string>,
    body?: RequestBody,
    signal?: AbortSignal,
): Promise<T>;
export async function requestEndpoint<T>(
    endpoint: string,
    method = 'GET',
    headers: Record<string, string> = {},
    body?: RequestBody,
    signal?: AbortSignal,
): Promise<T | void> {
    if (!endpoint.startsWith('/')) {
        throw new Error('API endpoints must start with /.');
    }

    const config = useRuntimeConfig();
    const backendBase = typeof config.public.backend === 'string' ? config.public.backend : '';
    const options: RequestInit = {
        method,
        credentials: 'include',
        cache: 'no-store',
        headers: {
            Accept: 'application/json',
            ...headers,
        },
        signal,
    };

    if (body !== undefined) {
        const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;
        options.headers = {
            Accept: 'application/json',
            ...headers,
            ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
        };
        options.body = isFormData ? body : JSON.stringify(body);
    }

    const response = await fetch(`${backendBase.replace(/\/+$/, '')}${endpoint}`, options);
    if (!response.ok) {
        throw new Error(`Django API returned HTTP ${response.status}.`);
    }

    if (response.status === 204 || response.status === 205 || response.headers.get('Content-Length') === '0') {
        return undefined;
    }

    return await response.json() as T;
}

/** Wraps an API request and returns either its JSON data or an error. */
export function tryRequestEndpoint(
    endpoint: string,
    method?: string,
    headers?: Record<string, string>,
    body?: RequestBody,
    signal?: AbortSignal,
): Promise<Result<void>>;
/** Wraps an API request and returns either its JSON response or an error. */
export function tryRequestEndpoint<T, E = Error>(
    endpoint: string,
    method?: string,
    headers?: Record<string, string>,
    body?: RequestBody,
    signal?: AbortSignal,
): Promise<Result<T, E>>;
export async function tryRequestEndpoint<T, E = Error>(
    endpoint: string,
    method?: string,
    headers: Record<string, string> = {},
    body?: RequestBody,
    signal?: AbortSignal,
): Promise<Result<T | void, E>> {
    return tryCatch<T | void, E>(requestEndpoint<T>(endpoint, method, headers, body, signal));
}

function isRecord(value: unknown): value is ApiRecord {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function readLight(value: unknown): string | undefined {
    if (typeof value !== 'string') return undefined;
    const state = value.trim().slice(0, 32);
    return state || undefined;
}

function normalizeDeviceRecords(payload: unknown): DeviceRecord[] {
    const records = Array.isArray(payload)
        ? payload
        : isRecord(payload) && Array.isArray(payload.results)
            ? payload.results
            : null;

    if (!records) {
        throw new Error('Django returned a response that is not a device list.');
    }

    return records.map((record: unknown) => {
        if (!isRecord(record) || typeof record.device_id !== 'string') {
            throw new Error('Django returned a device with an invalid ID.');
        }

        const apiState = isRecord(record.state) ? record.state : {};
        const state: SignalState = {
            light1: readLight(apiState.light1),
            light2: readLight(apiState.light2),
        };

        return {
            device_id: record.device_id.slice(0, 64),
            state,
            updated_at: typeof record.updated_at === 'string'
                ? record.updated_at.slice(0, 64)
                : undefined,
        };
    });
}

/** Fetches Django records and keeps only display-safe, allowlisted fields. */
export async function fetchDeviceRecords(
    endpoint: string,
    signal?: AbortSignal,
): Promise<Result<DeviceRecord[]>> {
    const response = await tryRequestEndpoint<unknown>(endpoint, 'GET', {}, undefined, signal);
    if (response.error !== undefined) return { error: response.error };

    try {
        return { data: normalizeDeviceRecords(response.data) };
    } catch (error: unknown) {
        return { error: error instanceof Error ? error : new Error('Invalid Django device data.') };
    }
}
