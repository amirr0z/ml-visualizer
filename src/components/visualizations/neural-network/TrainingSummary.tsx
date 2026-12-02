import type { Frame } from "@/lib/neural-network/types";
export default function TrainingSummary({
    frame,
    step,
    pointCount,
}: {
    frame: Frame;
    step: number;
    pointCount: number;
}) {
    const parameterCount =
        frame.network.weights.reduce(
            (s, l) => s + l.reduce((a, r) => a + r.length, 0),
            0,
        ) + frame.network.biases.reduce((s, l) => s + l.length, 0);
    return (
        <section className="analysis-card">
            <div className="analysis-card-title">Current training step</div>
            <p className="analysis-description">
                {step === 0
                    ? "The network is initialized. Advance one step to run forward propagation and backpropagation."
                    : "This view shows the exact weights and loss saved at epoch " +
                      step +
                      "."}
            </p>
            <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="metric-card">
                    <div className="metric-label">Training samples</div>
                    <div className="metric-value">{pointCount}</div>
                </div>
                <div className="metric-card">
                    <div className="metric-label">Parameters</div>
                    <div className="metric-value">{parameterCount}</div>
                </div>
            </div>
        </section>
    );
}
