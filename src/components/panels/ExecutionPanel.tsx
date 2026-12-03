"use client";
import {
    RotateCcw,
    SkipBack,
    ChevronLeft,
    Play,
    Pause,
    ChevronRight,
    SkipForward,
} from "lucide-react";
import type { AlgorithmName, AlgorithmSnapshot } from "@/lib/algorithms/types";
import { useLanguage } from "@/components/providers/LanguageProvider";
interface Props {
    algorithm: AlgorithmName;
    currentStep: number;
    totalSteps: number;
    currentSnapshot?: AlgorithmSnapshot;
    resetExecution: () => void;
    setCurrentStep: (v: number | ((n: number) => number)) => void;
    setPlaying: (v: boolean) => void;
    playing: boolean;
    togglePlay: () => void;
}
export default function ExecutionPanel({
    algorithm,
    currentStep,
    totalSteps,
    currentSnapshot,
    resetExecution,
    setCurrentStep,
    setPlaying,
    playing,
    togglePlay,
}: Props) {
    const { t } = useLanguage();
    return (
        <section className="panel execution-panel execution-fixed">
            <div id="neural-network-execution-slot" className={algorithm === "Neural Network" ? "" : "hidden"} />
            {algorithm !== "Neural Network" && (
                <>
                    <div className="flex items-center justify-between gap-2">
                        <div>
                            <div className="panel-title">{t("Execution")}</div>
                            <div className="panel-description">
                                {t("Step")} {currentStep + 1} / {totalSteps} ·{" "}
                                {t(currentSnapshot?.phase ?? "Ready")}
                            </div>
                        </div>
                        <button
                            className="text-button"
                            onClick={resetExecution}
                        >
                            <RotateCcw size={13} />
                            {t("Reset")}
                        </button>
                    </div>
                    <input
                        type="range"
                        min="0"
                        max={Math.max(0, totalSteps - 1)}
                        value={currentStep}
                        onChange={(e) => {
                            setCurrentStep(Number(e.target.value));
                            setPlaying(false);
                        }}
                        className="w-full mt-3"
                        aria-label="Execution timeline"
                    />
                    <div className="execution-compact-controls">
                        <button
                            className="execution-button"
                            onClick={() => {
                                setCurrentStep(0);
                                setPlaying(false);
                            }}
                            aria-label="First step"
                        >
                            <SkipBack size={16} />
                        </button>
                        <button
                            className="execution-button"
                            onClick={() =>
                                setCurrentStep((v) => Math.max(0, v - 1))
                            }
                            disabled={currentStep === 0}
                            aria-label="Previous step"
                        >
                            <ChevronLeft size={17} />
                        </button>
                        <button
                            className="execution-button primary"
                            onClick={togglePlay}
                            aria-label={playing ? "Pause" : "Play"}
                        >
                            {playing ? (
                                <Pause size={17} />
                            ) : (
                                <Play size={17} fill="currentColor" />
                            )}
                        </button>
                        <button
                            className="execution-button"
                            onClick={() =>
                                setCurrentStep((v) =>
                                    Math.min(totalSteps - 1, v + 1),
                                )
                            }
                            disabled={currentStep >= totalSteps - 1}
                            aria-label="Next step"
                        >
                            <ChevronRight size={17} />
                        </button>
                        <button
                            className="execution-button"
                            onClick={() => {
                                setCurrentStep(totalSteps - 1);
                                setPlaying(false);
                            }}
                            aria-label="Last step"
                        >
                            <SkipForward size={16} />
                        </button>
                    </div>
                    <div className="execution-step-title">
                        {t(currentSnapshot?.title ?? "")}
                    </div>
                </>
            )}
        </section>
    );
}
