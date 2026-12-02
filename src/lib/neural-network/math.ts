import type { Activation, Network } from "./types";
export function act(x: number, t: Activation) {
    if (t === "relu") return Math.max(0, x);
    if (t === "sigmoid")
        return 1 / (1 + Math.exp(-Math.max(-30, Math.min(30, x))));
    if (t === "linear") return Math.max(-10, Math.min(10, x));
    return Math.tanh(x);
}
export function deriv(z: number, a: number, t: Activation) {
    if (t === "relu") return z > 0 ? 1 : 0;
    if (t === "sigmoid") return a * (1 - a);
    if (t === "linear") return Math.abs(z) < 10 ? 1 : 0;
    return 1 - a * a;
}
export function init(sizes: number[], seed: number): Network {
    let s = seed >>> 0;
    const rnd = () => {
        s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
        return s / 4294967296;
    };
    return {
        weights: sizes
            .slice(1)
            .map((n, l) =>
                Array.from({ length: n }, () =>
                    Array.from(
                        { length: sizes[l] },
                        () =>
                            (rnd() * 2 - 1) *
                            Math.sqrt(2 / Math.max(1, sizes[l])),
                    ),
                ),
            ),
        biases: sizes.slice(1).map((n) => Array(n).fill(0)),
    };
}
export function forward(net: Network, x: number, y: number, t: Activation) {
    const values: number[][] = [[x, y]],
        zs: number[][] = [];
    for (let l = 0; l < net.weights.length; l++) {
        const z = net.weights[l].map((row, j) =>
            row.reduce((s, w, i) => s + w * values[l][i], net.biases[l][j]),
        );
        zs.push(z);
        values.push(
            z.map((v) =>
                l === net.weights.length - 1 ? act(v, "sigmoid") : act(v, t),
            ),
        );
    }
    return { values, zs, out: values[values.length - 1][0] };
}
