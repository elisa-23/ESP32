import type { SignalColor } from '~/types/device';

export function getSignalColor(value: unknown): SignalColor {
    const normalized = String(value ?? '').trim().toUpperCase();
    if (normalized.includes('RED')) return 'red';
    if (normalized.includes('YELLOW') || normalized.includes('AMBER')) return 'yellow';
    if (normalized.includes('GREEN')) return 'green';
    return 'unknown';
}
