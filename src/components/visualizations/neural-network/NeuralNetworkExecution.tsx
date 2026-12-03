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
import { useLanguage } from "@/components/providers/LanguageProvider";
interface Props {
    step: number;
    epochs: number;
    historyLength: number;
    playing: boolean;
    setPlaying: (v: boolean | ((n: boolean) => boolean)) => void;
    setStep: (v: number) => void;
    reset: () => void;
    next: () => void;
    error: string;
}
export default function NeuralNetworkExecution({
    step,
    epochs,
    historyLength,
    playing,
    setPlaying,
    setStep,
    reset,
    next,
    error,
}: Props) {
    const { t } = useLanguage();
    return (
        <div className="space-y-2">
            <div className="flex items-center justify-between">
                <div>
                    <div className="panel-title">{t("Execution")}</div>
                    <div className="panel-description">
                        {t("Step")} {step + 1} / {epochs + 1} ·{" "}
                        {step === 0
                            ? t("Initialization")
                            : playing
                              ? t("Training")
                              : t("Epoch") + " " + step}
                    </div>
                </div>
                <button className="text-button" onClick={reset}>
                    <RotateCcw size={13} />
                    {t("Reset")}
                </button>
            </div>
            <input
                type="range"
                min="0"
                max={Math.max(0, historyLength - 1)}
                value={step}
                onChange={(e) => setStep(Number(e.target.value))}
                className="w-full mt-3"
                aria-label="Training timeline"
            />
            <div className="execution-compact-controls">
                <button className="execution-button" onClick={() => setStep(0)}>
                    <SkipBack size={16} />
                </button>
                <button
                    className="execution-button"
                    disabled={step === 0}
                    onClick={() => setStep(step - 1)}
                >
                    <ChevronLeft size={17} />
                </button>
                <button
                    className="execution-button primary"
                    onClick={() => setPlaying((v) => !v)}
                    disabled={step >= epochs && historyLength > epochs}
                >
                    {playing ? (
                        <Pause size={17} />
                    ) : (
                        <Play size={17} fill="currentColor" />
                    )}
                </button>
                <button
                    className="execution-button"
                    disabled={step >= epochs}
                    onClick={() => {
                        setPlaying(false);
                        next();
                    }}
                >
                    <ChevronRight size={17} />
                </button>
                <button
                    className="execution-button"
                    onClick={() => setPlaying(true)}
                    disabled={step >= epochs}
                >
                    <SkipForward size={16} />
                </button>
            </div>
            <div
                className="execution-step-title"
                title={
                    step === 0
                        ? t("Initialize weights and biases")
                        : t("Epoch") + " " + step + ": " + t("forward propagation, loss calculation, backpropagation, and gradient descent")
                }
            >
                {step === 0
                    ? "Initialize weights and biases"
                    : "Epoch " +
                      step +
                      ": forward propagation, loss calculation, backpropagation, and gradient descent"}
            </div>
            {error && <p className="text-xs text-red-500">{error}</p>}
        </div>
    );
}
