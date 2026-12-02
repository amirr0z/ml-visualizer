"use client";
import {
    Activity,
    BookOpen,
    Calculator,
    GitBranch,
    BarChart3,
    Info,
    Shuffle,
} from "lucide-react";
import ScatterPlot from "@/components/visualizations/ScatterPlot";
import DecisionTreeView from "@/components/visualizations/DecisionTreeView";
import type {
    AlgorithmName,
    AlgorithmResult,
    AlgorithmSnapshot,
} from "@/lib/algorithms/types";
import type { DataPoint, DatasetName } from "@/lib/datasets/generateDataset";
import NeuralNetworkPlayground from "@/components/visualizations/NeuralNetworkPlayground";
type DatasetMeta = { name: DatasetName; label: string; description: string };
interface Props {
    selectedDataset?: DatasetMeta;
    algorithm: AlgorithmName;
    samples: number;
    currentSnapshot?: AlgorithmSnapshot;
    showLabels: boolean;
    seed: number;
    setSeed: (v: (n: number) => number) => void;
    resetExecution: () => void;
    points: DataPoint[];
    result: AlgorithmResult;
    currentStep: number;
    totalSteps: number;
    formatMetric: (value: number) => string;
    guide: {
        idea: string;
        mechanics: string[];
        assumptions: string[];
        complexity: string;
    };
    setCurrentStep: (v: number | ((n: number) => number)) => void;
    setPlaying: (v: boolean) => void;
    learningRate: number;
    epochs: number;
    resetKey: string;
}
export default function VisualizationPanel({
    selectedDataset,
    algorithm,
    samples,
    currentSnapshot,
    showLabels,
    seed,
    setSeed,
    resetExecution,
    points,
    result,
    currentStep,
    totalSteps,
    formatMetric,
    guide,
    setCurrentStep,
    setPlaying,
    learningRate,
    epochs,
    resetKey,
}: Props) {
    return (
        <section className="panel visualization-panel visualization-scroll-area">
            <div className="panel-header">
                <div>
                    <div className="panel-title">Algorithm Workspace</div>
                    <div className="panel-description">
                        {selectedDataset?.label} · {algorithm} · {samples}{" "}
                        observations
                    </div>
                </div>
                <span className="workspace-status">
                    <Activity size={13} />
                    {currentSnapshot?.phase ?? "Ready"}
                </span>
            </div>
            <div className="visualization-scroll-content">
                {algorithm === "Neural Network" ? (
                    <NeuralNetworkPlayground
                        key={resetKey}
                        points={points}
                        learningRate={learningRate}
                        epochs={epochs}
                        seed={seed}
                    />
                ) : (
                    <>
                        <section className="viz-section">
                            <div className="viz-section-heading">
                                <div>
                                    <div className="viz-section-title">
                                        Data visualization
                                    </div>
                                    <div className="panel-description">
                                        Observe how the selected algorithm
                                        changes the data representation.
                                    </div>
                                </div>
                                <button
                                    className="text-button"
                                    onClick={() => {
                                        setSeed((v) => v + 1);
                                        resetExecution();
                                    }}
                                >
                                    <Shuffle size={13} />
                                    Regenerate
                                </button>
                            </div>
                            <div className="viz-plot-wrap">
                                <ScatterPlot
                                    points={points}
                                    showLabels={showLabels}
                                    assignments={currentSnapshot?.assignments}
                                    centroids={currentSnapshot?.centroids}
                                    regressionLine={
                                        currentSnapshot?.regressionLine
                                    }
                                    decisionSplits={
                                        currentSnapshot?.decisionSplits
                                    }
                                    highlightedPointIds={
                                        currentSnapshot?.highlightedPointIds
                                    }
                                    title={selectedDataset?.label}
                                />
                            </div>
                            <div className="plot-meta">
                                <span>{samples} samples</span>
                                <span>2 features</span>
                                <span>Seed {seed}</span>
                                <span>
                                    {showLabels
                                        ? "Supervised labels visible"
                                        : "Unsupervised view"}
                                </span>
                            </div>
                        </section>

                        <section className="viz-section">
                            <div className="viz-section-heading">
                                <div>
                                    <div className="viz-section-title">
                                        Current step analysis
                                    </div>
                                    <div className="panel-description">
                                        Detailed explanation synchronized with
                                        the execution controls.
                                    </div>
                                </div>
                                <span className="phase-pill">
                                    {currentSnapshot?.phase ?? "Ready"}
                                </span>
                            </div>
                            <div className="analysis-card">
                                <div className="analysis-card-title">
                                    {currentSnapshot?.title ??
                                        "Ready to execute"}
                                </div>
                                <p className="analysis-description">
                                    {currentSnapshot?.description ??
                                        result.summary}
                                </p>
                                {(algorithm === "CART" ||
                                    algorithm === "C4.5") && (
                                    <div className="mt-5">
                                        <div className="analysis-card-title mb-3">
                                            Constructed decision tree — step{" "}
                                            {currentStep + 1}
                                        </div>
                                        <DecisionTreeView
                                            tree={currentSnapshot?.tree}
                                        />
                                    </div>
                                )}
                                {currentSnapshot?.equation && (
                                    <div className="equation-block">
                                        <span>Mathematical expression</span>
                                        <code>{currentSnapshot.equation}</code>
                                    </div>
                                )}
                                <div className="metric-grid">
                                    {Object.entries(
                                        currentSnapshot?.metrics ?? {},
                                    ).map(([key, value]) => (
                                        <div className="metric-card" key={key}>
                                            <div className="metric-label">
                                                {key
                                                    .replace(/([A-Z])/g, " $1")
                                                    .replace(/^./, (c) =>
                                                        c.toUpperCase(),
                                                    )}
                                            </div>
                                            <div className="metric-value">
                                                {formatMetric(value)}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                {currentSnapshot?.details?.length ? (
                                    <div className="detail-table">
                                        {currentSnapshot.details.map(
                                            (detail, index) => (
                                                <div
                                                    className="detail-row"
                                                    key={index}
                                                >
                                                    <span>{detail.name}</span>
                                                    <strong>
                                                        {detail.value}
                                                    </strong>
                                                </div>
                                            ),
                                        )}
                                    </div>
                                ) : (
                                    <p className="empty-note">
                                        No additional numeric details are
                                        emitted for this step.
                                    </p>
                                )}
                            </div>
                        </section>

                        <section className="viz-section">
                            <div className="viz-section-heading">
                                <div>
                                    <div className="viz-section-title">
                                        How {algorithm} works
                                    </div>
                                    <div className="panel-description">
                                        Algorithm overview and the reasoning
                                        behind each stage.
                                    </div>
                                </div>
                                <BookOpen
                                    size={17}
                                    style={{ color: "var(--accent)" }}
                                />
                            </div>
                            <div className="guide-grid">
                                <div className="guide-card guide-wide">
                                    <div className="guide-card-heading">
                                        <Info size={15} />
                                        Core idea
                                    </div>
                                    <p>{guide.idea}</p>
                                </div>
                                <div className="guide-card">
                                    <div className="guide-card-heading">
                                        <GitBranch size={15} />
                                        Algorithm workflow
                                    </div>
                                    <ol className="guide-list">
                                        {guide.mechanics.map((item, i) => (
                                            <li key={i}>
                                                <span>{i + 1}</span>
                                                {item}
                                            </li>
                                        ))}
                                    </ol>
                                </div>
                                <div className="guide-card">
                                    <div className="guide-card-heading">
                                        <Calculator size={15} />
                                        Assumptions & interpretation
                                    </div>
                                    <ul className="guide-bullets">
                                        {guide.assumptions.map((item) => (
                                            <li key={item}>{item}</li>
                                        ))}
                                    </ul>
                                    <div className="complexity-note">
                                        <strong>Computational note</strong>
                                        <p>{guide.complexity}</p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section className="viz-section">
                            <div className="viz-section-heading">
                                <div>
                                    <div className="viz-section-title">
                                        Execution history
                                    </div>
                                    <div className="panel-description">
                                        Select any recorded stage to inspect its
                                        state and calculations.
                                    </div>
                                </div>
                                <BarChart3
                                    size={17}
                                    style={{ color: "var(--accent)" }}
                                />
                            </div>
                            <div className="history-list">
                                {result.snapshots.map((step, index) => (
                                    <button
                                        key={step.index}
                                        className={`history-item ${index === currentStep ? "selected" : ""}`}
                                        onClick={() => {
                                            setCurrentStep(index);
                                            setPlaying(false);
                                        }}
                                    >
                                        <span className="history-index">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                        <span className="history-copy">
                                            <strong>{step.title}</strong>
                                            <small>{step.description}</small>
                                        </span>
                                        <span className="history-phase">
                                            {step.phase}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </section>

                        <section className="viz-section">
                            <div className="viz-section-heading">
                                <div>
                                    <div className="viz-section-title">
                                        Model summary
                                    </div>
                                    <div className="panel-description">
                                        Overall interpretation of this algorithm
                                        run.
                                    </div>
                                </div>
                            </div>
                            <div className="summary-card">
                                <p>{result.summary}</p>
                                <div className="summary-stats">
                                    <div>
                                        <span>Algorithm</span>
                                        <strong>{algorithm}</strong>
                                    </div>
                                    <div>
                                        <span>Execution steps</span>
                                        <strong>{totalSteps}</strong>
                                    </div>
                                    <div>
                                        <span>Training data</span>
                                        <strong>{samples} points</strong>
                                    </div>
                                    <div>
                                        <span>Current stage</span>
                                        <strong>
                                            {currentStep + 1} / {totalSteps}
                                        </strong>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </>
                )}
            </div>
        </section>
    );
}
