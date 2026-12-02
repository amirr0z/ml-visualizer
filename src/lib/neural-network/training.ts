import type { Activation, Network, TrainingPoint } from "./types";
import { deriv, forward } from "./math";
export function trainOne(
    net: Network,
    data: TrainingPoint[],
    t: Activation,
    rate: number,
) {
    const next: Network = {
        weights: net.weights.map((l) => l.map((r) => [...r])),
        biases: net.biases.map((l) => [...l]),
    };
    const gw = next.weights.map((l) => l.map((r) => r.map(() => 0))),
        gb = next.biases.map((l) => l.map(() => 0));
    let loss = 0;
    for (const p of data) {
        const f = forward(next, p.x, p.y, t),
            o = Math.max(1e-7, Math.min(1 - 1e-7, f.out));
        loss -= p.target * Math.log(o) + (1 - p.target) * Math.log(1 - o);
        let d = [o - p.target];
        for (let l = next.weights.length - 1; l >= 0; l--) {
            for (let j = 0; j < d.length; j++) {
                gb[l][j] += d[j];
                for (let i = 0; i < next.weights[l][j].length; i++)
                    gw[l][j][i] += d[j] * f.values[l][i];
            }
            if (l > 0) {
                const prev = Array(next.weights[l][0].length).fill(0);
                for (let i = 0; i < prev.length; i++) {
                    let sum = 0;
                    for (let j = 0; j < d.length; j++)
                        sum += next.weights[l][j][i] * d[j];
                    prev[i] = sum * deriv(f.zs[l - 1][i], f.values[l][i], t);
                }
                d = prev;
            }
        }
    }
    const scale = Math.min(Math.max(rate, 0), 1) / Math.max(1, data.length);
    next.weights.forEach((l, a) =>
        l.forEach((r, b) =>
            r.forEach((_, c) => {
                const g = Math.max(-5, Math.min(5, gw[a][b][c]));
                next.weights[a][b][c] = Math.max(
                    -8,
                    Math.min(8, next.weights[a][b][c] - scale * g),
                );
            }),
        ),
    );
    next.biases.forEach((l, a) =>
        l.forEach((_, b) => {
            const g = Math.max(-5, Math.min(5, gb[a][b]));
            next.biases[a][b] = Math.max(
                -8,
                Math.min(8, next.biases[a][b] - scale * g),
            );
        }),
    );
    const avg = loss / Math.max(1, data.length);
    if (
        !Number.isFinite(avg) ||
        next.weights.some((l) =>
            l.some((r) => r.some((w) => !Number.isFinite(w))),
        )
    )
        throw Error(
            "Numerical instability. Reset the network or reduce the learning rate.",
        );
    return { network: next, loss: avg };
}
