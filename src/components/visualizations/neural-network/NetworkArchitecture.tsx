import type { Frame } from "@/lib/neural-network/types";
export default function NetworkArchitecture({ frame }: { frame: Frame }) {
    const layers = [2, ...frame.network.weights.map((l) => l.length)],
        width = Math.max(900, layers.length * 230),
        height = Math.max(340, Math.max(...layers) * 76 + 100),
        xAt = (l: number) => 80 + (l * (width - 160)) / (layers.length - 1),
        yAt = (l: number, i: number) =>
            height / 2 - (layers[l] - 1) * 34 + i * 68;
    return (
        <section className="analysis-card">
            <div className="analysis-card-title">
                Network architecture and live weights
            </div>
            <p className="analysis-description">
                Connection labels and thickness represent the current weights
                and update at every epoch.
            </p>
            <div
                className="overflow-auto rounded-lg mt-3"
                style={{ maxHeight: 560, background: "var(--plot-bg)" }}
            >
                <svg
                    width={width}
                    height={height}
                    viewBox={"0 0 " + width + " " + height}
                    role="img"
                    aria-label="Scrollable neural network architecture"
                >
                    {layers.slice(0, -1).map((count, l) => (
                        <g key={l}>
                            {Array.from({ length: count }, (_, i) =>
                                Array.from(
                                    { length: layers[l + 1] },
                                    (_, j) => {
                                        const w =
                                                frame.network.weights[l][j][i],
                                            x1 = xAt(l) + 19,
                                            y1 = yAt(l, i),
                                            x2 = xAt(l + 1) - 19,
                                            y2 = yAt(l + 1, j);
                                        return (
                                            <g key={i + "-" + j}>
                                                <title>{`Connection weight: ${w.toFixed(4)}`}</title>
                                                <line
                                                    x1={x1}
                                                    y1={y1}
                                                    x2={x2}
                                                    y2={y2}
                                                    stroke={
                                                        w >= 0
                                                            ? "#22d3ee"
                                                            : "#a78bfa"
                                                    }
                                                    strokeWidth={
                                                        1 +
                                                        Math.min(
                                                            4,
                                                            Math.abs(w) * 1.5,
                                                        )
                                                    }
                                                    opacity=".85"
                                                />
                                            </g>
                                        );
                                    },
                                ),
                            )}
                        </g>
                    ))}
                    {layers.map((count, l) => (
                        <g key={l}>
                            <text
                                x={xAt(l)}
                                y="28"
                                textAnchor="middle"
                                fontSize="13"
                                fill="var(--text-muted)"
                            >
                                {l === 0
                                    ? "Input"
                                    : l === layers.length - 1
                                      ? "Output"
                                      : "Hidden " + l}
                            </text>
                            {Array.from({ length: count }, (_, i) => (
                                <g key={i}>
                                    <circle
                                        cx={xAt(l)}
                                        cy={yAt(l, i)}
                                        r="19"
                                        fill="var(--panel-secondary)"
                                        stroke="var(--accent)"
                                        strokeWidth="2"
                                    />
                                    <text
                                        x={xAt(l)}
                                        y={yAt(l, i) + 4}
                                        fontSize="10"
                                        textAnchor="middle"
                                        fill="var(--text-primary)"
                                    >
                                        {l === 0 ? "x" + (i + 1) : i + 1}
                                    </text>
                                </g>
                            ))}
                        </g>
                    ))}
                </svg>
            </div>
            <div className="plot-meta">
                <span style={{ color: "#22d3ee" }}>Cyan: positive weights</span>
                <span style={{ color: "#a78bfa" }}>
                    Purple: negative weights
                </span>
                <span>Epoch {frame.epoch}</span>
            </div>
        </section>
    );
}
