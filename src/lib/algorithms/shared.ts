import type { DataPoint } from "@/lib/datasets/generateDataset";
import type { AlgorithmResult, AlgorithmSnapshot, Centroid } from "./types";

export function distance(a: DataPoint | Centroid, b: DataPoint | Centroid) {
    return Math.hypot(a.x - b.x, a.y - b.y);
}

export function mean(values: number[]) {
    return values.length
        ? values.reduce((a, b) => a + b, 0) / values.length
        : 0;
}

export function variance(values: number[]) {
    if (!values.length) return 0;
    const m = mean(values);
    return mean(values.map(v => (v - m) ** 2));
}

export function createRandom(seed: number) {
    let state = seed >>> 0;

    return () => {
        state = (state * 1664525 + 1013904223) >>> 0;
        return state / 4294967296;
    };
}

export function shuffle<T>(items: T[], seed: number): T[] {
    const result = [...items];
    const random = createRandom(seed);

    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}

export function snapshot(
    index: number,
    phase: AlgorithmSnapshot["phase"],
    title: string,
    description: string,
    extra: Partial<AlgorithmSnapshot> = {}
): AlgorithmSnapshot {
    return {
        index,
        phase,
        title,
        description,
        metrics: {},
        ...extra,
    };
}

export function makeResult(
    algorithm: AlgorithmResult["algorithm"],
    snapshots: AlgorithmSnapshot[],
    summary: string
): AlgorithmResult {
    return {
        algorithm,
        snapshots,
        finalMetrics: snapshots[snapshots.length - 1]?.metrics ?? {},
        summary,
    };
}

export function trainTestSplit(points: DataPoint[], seed: number) {
    const shuffled = shuffle(points, seed);
    const split = Math.max(1, Math.floor(shuffled.length * 0.8));

    return {
        train: shuffled.slice(0, split),
        test: shuffled.slice(split),
    };
}

export function accuracy(actual: number[], predicted: number[]) {
    if (!actual.length) return 0;

    return actual.filter(
        (value, index) => value === predicted[index]
    ).length / actual.length;
}

export function mse(actual: number[], predicted: number[]) {
    if (!actual.length) return 0;

    return mean(actual.map(
        (value, index) => (value - predicted[index]) ** 2
    ));
}
