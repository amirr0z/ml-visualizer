import { motion } from "motion/react";
import type { Frame } from "@/lib/neural-network/types";
import { useLanguage } from "@/components/providers/LanguageProvider";
export default function NetworkArchitecture({ frame }: { frame: Frame }) {
    const { t } = useLanguage();
    const layers = [2, ...frame.network.weights.map((l) => l.length)],
        width = Math.max(900, layers.length * 230),
        height = Math.max(340, Math.max(...layers) * 76 + 100),
        xAt = (l: number) => 80 + (l * (width - 160)) / (layers.length - 1),
        yAt = (l: number, i: number) =>
            height / 2 - (layers[l] - 1) * 34 + i * 68;
    return (
        <section className="analysis-card">
            <div className="analysis-card-title">
                {t("Network architecture and live weights")}
            </div>
            <p className="analysis-description">
                {t("Connection labels and thickness represent the current weights and update at every epoch.")}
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
                    aria-label={t("Scrollable neural network architecture")}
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
                                                <title>{t("Connection weight")}: {w.toFixed(4)}</title>
                                                <motion.line initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 0.85 }} transition={{ duration: 0.42, delay: Math.min(l * 0.07, 0.28) }}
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
                                    ? t("Input")
                                    : l === layers.length - 1
                                      ? t("Output")
                                      : t("Hidden") + " " + l}
                            </text>
                            {Array.from({ length: count }, (_, i) => (
                                <g key={i}>
                                    <motion.circle initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 280, damping: 20, delay: Math.min(l * 0.06 + i * 0.012, 0.35) }} style={{ transformOrigin: `${xAt(l)}px ${yAt(l, i)}px` }}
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
                <span style={{ color: "#22d3ee" }}>{t("Cyan: positive weights")}</span>
                <span style={{ color: "#a78bfa" }}>
                    {t("Purple: negative weights")}
                </span>
                <span>{t("Epoch")} {frame.epoch}</span>
            </div>
        </section>
    );
}
