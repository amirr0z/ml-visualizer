"use client";
import type { Activation, Frame } from "@/lib/neural-network/types";
import { useLanguage } from "@/components/providers/LanguageProvider";
interface Props {
    activation: Activation;
    setActivation: (value: Activation) => void;
    sizes: number[];
    setSizes: (update: (sizes: number[]) => number[]) => void;
    applyArchitecture: () => void;
    frame: Frame;
}
export default function NeuralNetworkControls({
    activation,
    setActivation,
    sizes,
    setSizes,
    applyArchitecture,
    frame,
}: Props) {
    const { t } = useLanguage();
    return (
        <div className="space-y-4">
            <div>
                <label className="control-label">{t("Activation function")}</label>
                <select
                    className="control-select"
                    value={activation}
                    onChange={(event) =>
                        setActivation(event.target.value as Activation)
                    }
                >
                    <option value="tanh">Tanh</option>
                    <option value="relu">ReLU</option>
                    <option value="sigmoid">Sigmoid</option>
                    <option value="linear">Linear</option>
                </select>
            </div>
            <div
                className="rounded-lg border p-3 space-y-3"
                style={{ borderColor: "var(--border)" }}
            >
                <div className="flex justify-between">
                    <span className="text-xs font-semibold">
                        {t("Hidden layer configuration")}
                    </span>
                    <span className="text-[10px]">{sizes.length} {t("layers")}</span>
                </div>
                {sizes.map((count, index) => (
                    <div
                        key={index}
                        className="flex items-center justify-between text-xs"
                    >
                        <span>{t("Hidden layer")} {index + 1}</span>
                        <div className="flex items-center gap-2">
                            <button
                                className="icon-button !w-7 !h-7 border"
                                onClick={() =>
                                    setSizes((previous) =>
                                        previous.map((value, i) =>
                                            i === index
                                                ? Math.max(1, value - 1)
                                                : value,
                                        ),
                                    )
                                }
                            >
                                −
                            </button>
                            <b>{count}</b>
                            <button
                                className="icon-button !w-7 !h-7 border"
                                onClick={() =>
                                    setSizes((previous) =>
                                        previous.map((value, i) =>
                                            i === index
                                                ? Math.min(12, value + 1)
                                                : value,
                                        ),
                                    )
                                }
                            >
                                +
                            </button>
                        </div>
                    </div>
                ))}
                <div className="flex gap-3">
                    <button
                        className="text-button"
                        disabled={sizes.length >= 6}
                        onClick={() =>
                            setSizes((previous) =>
                                previous.length < 6
                                    ? [...previous, 3]
                                    : previous,
                            )
                        }
                    >
                        {t("+ Add layer")}
                    </button>
                    <button
                        className="text-button"
                        disabled={sizes.length <= 1}
                        onClick={() =>
                            setSizes((previous) =>
                                previous.length > 1
                                    ? previous.slice(0, -1)
                                    : previous,
                            )
                        }
                    >
                        {t("Remove last")}
                    </button>
                </div>
                <button className="text-button" onClick={applyArchitecture}>
                    {t("Apply architecture")}
                </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
                <div className="metric-card">
                    <div className="metric-label">{t("Epoch")}</div>
                    <div className="metric-value">{frame.epoch}</div>
                </div>
                <div className="metric-card">
                    <div className="metric-label">{t("Training loss")}</div>
                    <div className="metric-value">{frame.loss.toFixed(5)}</div>
                </div>
            </div>
        </div>
    );
}
