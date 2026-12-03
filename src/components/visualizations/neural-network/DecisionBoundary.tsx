import { motion } from "motion/react";
import type { DataPoint } from "@/lib/datasets/generateDataset";
import { useLanguage } from "@/components/providers/LanguageProvider";
interface Cell {
    x: number;
    y: number;
    v: number;
}
interface Props {
    grid: Cell[];
    points: DataPoint[];
    positive: number;
    playing: boolean;
    epoch: number;
}
export default function DecisionBoundary({
    grid,
    points,
    positive,
    playing,
    epoch,
}: Props) {
    const { t } = useLanguage();
    return (
        <section className="analysis-card">
            <div className="flex justify-between gap-3">
                <div>
                    <div className="analysis-card-title">
                        {t("Learned decision boundary")}
                    </div>
                    <p className="analysis-description">
                        {t("The output changes as you move through the training history.")}
                    </p>
                </div>
                <span className="phase-pill">
                    {playing ? t("Training") : t("Paused")} · {t("Epoch")} {epoch}
                </span>
            </div>
            <svg viewBox="0 0 480 480" className="w-full max-h-[620px] mt-3">
                <rect
                    x="60"
                    y="60"
                    width="360"
                    height="360"
                    fill="var(--plot-bg)"
                />
                <motion.g key={`boundary-${epoch}`} initial={{ opacity: 0.15 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
                {grid.map((c, i) => (
                    <rect
                        key={i}
                        x={60 + (c.x * 360) / 30}
                        y={60 + (c.y * 360) / 30}
                        width="12.1"
                        height="12.1"
                        fill={c.v >= 0.5 ? "#22d3ee" : "#a78bfa"}
                        opacity={0.28 + Math.abs(c.v - 0.5) * 1.1}
                    />
                ))}
                </motion.g>
                <motion.g key={`samples-${epoch}`} initial={{ opacity: 0, scale: 0.985 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }}>
                {points.map((p) => (
                    <circle
                        key={p.id}
                        cx={240 + p.x * 150}
                        cy={240 - p.y * 150}
                        r="4.8"
                        fill={p.label === positive ? "#22d3ee" : "#a78bfa"}
                        stroke="var(--panel-bg)"
                        strokeWidth="1.8"
                    />
                ))}
                </motion.g>
            </svg>
            <div className="plot-meta">
                <span style={{ color: "#22d3ee" }}>{t("Cyan: positive class")}</span>
                <span style={{ color: "#a78bfa" }}>{t("Purple: negative class")}</span>
                <span>{t("Binary cross-entropy")}</span>
            </div>
        </section>
    );
}
