export function formatTimestamp(value?: string): string {
    if (!value) return 'Waiting for first update';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return 'Timestamp unavailable';

    return new Intl.DateTimeFormat(undefined, {
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit',
    }).format(date);
}

export function elapsedLabel(value: string | undefined, now: number): string {
    if (!value) return 'No telemetry yet';
    const timestamp = new Date(value).getTime();
    if (!Number.isFinite(timestamp)) return 'Time unavailable';

    const elapsedSeconds = Math.max(0, Math.floor((now - timestamp) / 1_000));
    if (elapsedSeconds < 2) return 'Just now';
    if (elapsedSeconds < 60) return `${elapsedSeconds}s ago`;
    return `${Math.floor(elapsedSeconds / 60)}m ago`;
}
