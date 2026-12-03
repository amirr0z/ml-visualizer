import { motion } from "motion/react";
import type { Frame } from "@/lib/neural-network/types";
import { useLanguage } from "@/components/providers/LanguageProvider";
export default function TrainingSummary({
    frame,
    step,
    pointCount,
}: {
    frame: Frame;
    step: number;
    pointCount: number;
}) {
    const { t } = useLanguage();
    const parameterCount =
        frame.network.weights.reduce(
            (s, l) => s + l.reduce((a, r) => a + r.length, 0),
            0,
        ) + frame.network.biases.reduce((s, l) => s + l.length, 0);
    return (
        <motion.section className="analysis-card" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.32 }}>
            <div className="analysis-card-title">{t("Current training step")}</div>
            <p className="analysis-description">
                {step === 0
                    ? t("The network is initialized. Advance one step to run forward propagation and backpropagation.")
                    : t("This view shows the exact weights and loss saved at epoch ") +
                      step +
                      "."}
            </p>
            <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="metric-card">
                    <div className="metric-label">{t("Training samples")}</div>
                    <div className="metric-value">{pointCount}</div>
                </div>
                <div className="metric-card">
                    <div className="metric-label">{t("Parameters")}</div>
                    <div className="metric-value">{parameterCount}</div>
                </div>
            </div>
        </motion.section>
    );
}
