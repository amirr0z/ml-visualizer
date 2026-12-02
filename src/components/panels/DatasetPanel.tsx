"use client";
import { Database, SlidersHorizontal, Shuffle } from "lucide-react";
import { datasets } from "@/lib/algorithms/catalog";
import type {
    AlgorithmName,
    AlgorithmParameters,
} from "@/lib/algorithms/types";
import type { DatasetName } from "@/lib/datasets/generateDataset";
interface Props {
    algorithm: AlgorithmName;
    dataset: DatasetName;
    setDataset: (v: DatasetName) => void;
    resetExecution: () => void;
    samples: number;
    setSamples: (v: number) => void;
    noise: number;
    setNoise: (v: number) => void;
    seed: number;
    setSeed: (v: (n: number) => number) => void;
    parameters: AlgorithmParameters;
    updateParameter: <K extends keyof AlgorithmParameters>(
        key: K,
        value: AlgorithmParameters[K],
    ) => void;
    selectedDataset?: (typeof datasets)[number];
}
export default function DatasetPanel({
    algorithm,
    dataset,
    setDataset,
    resetExecution,
    samples,
    setSamples,
    noise,
    setNoise,
    seed,
    setSeed,
    parameters,
    updateParameter,
    selectedDataset,
}: Props) {
    return (
        <section className="panel control-panel">
            <div className="flex items-center justify-between mb-4">
                <div>
                    <div className="panel-title">Dataset Generator</div>
                    <div className="panel-description">Synthetic 2D data</div>
                </div>
                <Database size={16} style={{ color: "var(--accent)" }} />
            </div>
            <div className="grid grid-cols-2 gap-2">
                {datasets
                    .filter(
                        (item) =>
                            item.name !== "linear-regression" ||
                            algorithm === "Linear Regression",
                    )
                    .map((item) => (
                        <button
                            key={item.name}
                            onClick={() => {
                                setDataset(item.name);
                                resetExecution();
                            }}
                            className={`dataset-option ${dataset === item.name ? "active" : ""}`}
                        >
                            <div className="dataset-option-name">
                                {item.label}
                            </div>
                            <div className="dataset-option-description">
                                {item.description}
                            </div>
                        </button>
                    ))}
            </div>
            <div className="control-section">
                <div className="flex items-center gap-2 mb-4">
                    <SlidersHorizontal
                        size={14}
                        style={{ color: "var(--accent)" }}
                    />
                    <div className="text-xs font-semibold">
                        Dataset Parameters
                    </div>
                </div>
                <div className="mb-5">
                    <label className="control-label">
                        <span>Number of samples</span>
                        <span className="control-value">{samples}</span>
                    </label>
                    <input
                        type="range"
                        min="50"
                        max="1000"
                        step="50"
                        value={samples}
                        onChange={(e) => {
                            setSamples(Number(e.target.value));
                            resetExecution();
                        }}
                    />
                </div>
                <div>
                    <label className="control-label">
                        <span>Noise</span>
                        <span className="control-value">
                            {noise.toFixed(2)}
                        </span>
                    </label>
                    <input
                        type="range"
                        min="0"
                        max="0.5"
                        step="0.01"
                        value={noise}
                        onChange={(e) => {
                            setNoise(Number(e.target.value));
                            resetExecution();
                        }}
                    />
                </div>
                <button
                    className="text-button mt-4"
                    onClick={() => {
                        setSeed((v) => v + 1);
                        resetExecution();
                    }}
                >
                    <Shuffle size={14} />
                    Regenerate samples
                </button>
            </div>
            <div className="control-section">
                <div className="text-xs font-semibold mb-4">
                    {algorithm} Parameters
                </div>
                {algorithm === "Neural Network" && (
                    <>
                        <div
                            id="neural-network-controls-slot"
                            className="space-y-4"
                        />
                        <div className="mt-4">
                            <label className="control-label">
                                <span>Learning rate</span>
                                <span className="control-value">
                                    {parameters.learningRate.toFixed(3)}
                                </span>
                            </label>
                            <input
                                type="range"
                                min="0.001"
                                max="1"
                                step="0.001"
                                value={parameters.learningRate}
                                onChange={(e) =>
                                    updateParameter(
                                        "learningRate",
                                        Number(e.target.value),
                                    )
                                }
                            />
                        </div>
                        <div className="mt-4">
                            <label className="control-label">
                                <span>Training epochs</span>
                                <span className="control-value">
                                    {parameters.epochs}
                                </span>
                            </label>
                            <input
                                type="range"
                                min="10"
                                max="500"
                                step="10"
                                value={parameters.epochs}
                                onChange={(e) =>
                                    updateParameter(
                                        "epochs",
                                        Number(e.target.value),
                                    )
                                }
                            />
                        </div>
                    </>
                )}
                {algorithm === "K-Means" && (
                    <>
                        <label className="control-label">
                            <span>Number of clusters (K)</span>
                            <span className="control-value">
                                {parameters.clusters}
                            </span>
                        </label>
                        <input
                            type="range"
                            min="2"
                            max="8"
                            value={parameters.clusters}
                            onChange={(e) =>
                                updateParameter(
                                    "clusters",
                                    Number(e.target.value),
                                )
                            }
                        />
                        <div className="mt-4">
                            <label className="control-label">
                                Initialization
                            </label>
                            <select
                                className="control-select"
                                value={parameters.initialization}
                                onChange={(e) =>
                                    updateParameter(
                                        "initialization",
                                        e.target.value as "random" | "kmeans++",
                                    )
                                }
                            >
                                <option value="random">Random</option>
                                <option value="kmeans++">K-Means++</option>
                            </select>
                        </div>
                    </>
                )}
                {algorithm === "KNN" && (
                    <>
                        <label className="control-label">
                            <span>Neighbors (K)</span>
                            <span className="control-value">
                                {parameters.neighbors}
                            </span>
                        </label>
                        <input
                            type="range"
                            min="1"
                            max="20"
                            value={parameters.neighbors}
                            onChange={(e) =>
                                updateParameter(
                                    "neighbors",
                                    Number(e.target.value),
                                )
                            }
                        />
                    </>
                )}
                {(algorithm === "CART" || algorithm === "C4.5") && (
                    <>
                        <label className="control-label">
                            <span>Maximum tree depth</span>
                            <span className="control-value">
                                {parameters.maxDepth}
                            </span>
                        </label>
                        <input
                            type="range"
                            min="1"
                            max="8"
                            value={parameters.maxDepth}
                            onChange={(e) =>
                                updateParameter(
                                    "maxDepth",
                                    Number(e.target.value),
                                )
                            }
                        />
                    </>
                )}
                {(algorithm === "SVM" || algorithm === "Linear Regression") && (
                    <>
                        <label className="control-label">
                            <span>Learning rate</span>
                            <span className="control-value">
                                {parameters.learningRate.toFixed(3)}
                            </span>
                        </label>
                        <input
                            type="range"
                            min="0.001"
                            max="0.1"
                            step="0.001"
                            value={parameters.learningRate}
                            onChange={(e) =>
                                updateParameter(
                                    "learningRate",
                                    Number(e.target.value),
                                )
                            }
                        />
                        <div className="mt-4">
                            <label className="control-label">
                                <span>Training epochs</span>
                                <span className="control-value">
                                    {parameters.epochs}
                                </span>
                            </label>
                            <input
                                type="range"
                                min="10"
                                max="200"
                                step="10"
                                value={parameters.epochs}
                                onChange={(e) =>
                                    updateParameter(
                                        "epochs",
                                        Number(e.target.value),
                                    )
                                }
                            />
                        </div>
                    </>
                )}
                {algorithm === "SVM" && (
                    <div className="mt-4">
                        <label className="control-label">
                            <span>Regularization (λ)</span>
                            <span className="control-value">
                                {parameters.regularization.toFixed(3)}
                            </span>
                        </label>
                        <input
                            type="range"
                            min="0.001"
                            max="0.1"
                            step="0.001"
                            value={parameters.regularization}
                            onChange={(e) =>
                                updateParameter(
                                    "regularization",
                                    Number(e.target.value),
                                )
                            }
                        />
                    </div>
                )}
            </div>
            <div className="control-section">
                <div className="text-xs font-semibold mb-3">
                    Dataset Information
                </div>
                {(
                    [
                        ["Dataset", selectedDataset?.label ?? dataset],
                        ["Samples", samples],
                        ["Features", 2],
                        ["Noise", noise.toFixed(2)],
                        ["Seed", seed],
                    ] as const
                ).map(([label, value]) => (
                    <div
                        key={label}
                        className="flex justify-between py-2 border-b text-[11px]"
                        style={{ borderColor: "var(--border)" }}
                    >
                        <span style={{ color: "var(--text-muted)" }}>
                            {label}
                        </span>
                        <span>{value}</span>
                    </div>
                ))}
            </div>
        </section>
    );
}
