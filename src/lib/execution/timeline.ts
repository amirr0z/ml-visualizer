export function getSnapshotAt<T>(snapshots: T[], step: number): T | undefined {
    if (snapshots.length === 0) return undefined;
    const index = Math.max(0, Math.min(Math.floor(step), snapshots.length - 1));
    return snapshots[index];
}
