export function formatMetric(value: number): string {
    return Number.isFinite(value) ? Number(value).toFixed(5) : String(value);
}
