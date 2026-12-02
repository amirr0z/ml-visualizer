"use client";
import { useEffect, useMemo, useState } from "react";
import {
    generateDataset,
    type DatasetName,
} from "@/lib/datasets/generateDataset";
import { runAlgorithm } from "@/lib/algorithms/engine";
import {
    DEFAULT_PARAMETERS,
    type AlgorithmName,
    type AlgorithmParameters,
} from "@/lib/algorithms/types";
import {
    datasets,
    classificationAlgorithms,
    algorithmGuides,
} from "@/lib/algorithms/catalog";
import { getSnapshotAt } from "@/lib/execution/timeline";
import { formatMetric } from "@/lib/utils/format";
export function useAlgorithmWorkspace() {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [algorithm, setAlgorithm] = useState<AlgorithmName>("K-Means");
    const [dataset, setDataset] = useState<DatasetName>("blobs");
    const [samples, setSamples] = useState(200);
    const [noise, setNoise] = useState(0.05);
    const [seed, setSeed] = useState(42);
    const [parameters, setParameters] =
        useState<AlgorithmParameters>(DEFAULT_PARAMETERS);
    const [currentStep, setCurrentStep] = useState(0);
    const [playing, setPlaying] = useState(false);
    const data = useMemo(
        () => generateDataset({ type: dataset, samples, noise, seed }),
        [dataset, samples, noise, seed],
    );
    const result = useMemo(
        () =>
            runAlgorithm({ algorithm, points: data.points, parameters, seed }),
        [algorithm, data, parameters, seed],
    );
    const totalSteps = Math.max(1, result.snapshots.length);
    const currentSnapshot = getSnapshotAt(result.snapshots, currentStep);
    const selectedDataset = datasets.find((item) => item.name === dataset);
    const guide = algorithmGuides[algorithm];
    const showLabels =
        classificationAlgorithms.includes(algorithm) ||
        algorithm === "Neural Network";
    useEffect(() => {
        if (!playing || currentStep >= totalSteps - 1) return;
        const timer = window.setTimeout(() => {
            const nextStep = Math.min(currentStep + 1, totalSteps - 1);
            setCurrentStep(nextStep);
            if (nextStep >= totalSteps - 1) setPlaying(false);
        }, 1000);
        return () => window.clearTimeout(timer);
    }, [playing, currentStep, totalSteps]);
    function resetExecution() {
        setCurrentStep(0);
        setPlaying(false);
    }
    function updateParameter<K extends keyof AlgorithmParameters>(
        key: K,
        value: AlgorithmParameters[K],
    ) {
        setParameters((previous) => ({ ...previous, [key]: value }));
        resetExecution();
    }
    function selectAlgorithm(value: string) {
        const next = value as AlgorithmName;
        setAlgorithm(next);
        if (next === "Linear Regression") setDataset("linear-regression");
        else if (next === "Neural Network") setDataset("xor");
        else if (dataset === "linear-regression") setDataset("blobs");
        resetExecution();
    }
    function togglePlay() {
        if (currentStep >= totalSteps - 1) setCurrentStep(0);
        setPlaying((value) => !value);
    }
    return {
        sidebarOpen,
        setSidebarOpen,
        algorithm,
        setAlgorithm,
        dataset,
        setDataset,
        samples,
        setSamples,
        noise,
        setNoise,
        seed,
        setSeed,
        parameters,
        setParameters,
        currentStep,
        setCurrentStep,
        playing,
        setPlaying,
        data,
        result,
        totalSteps,
        currentSnapshot,
        selectedDataset,
        guide,
        showLabels,
        resetExecution,
        updateParameter,
        selectAlgorithm,
        togglePlay,
        formatMetric,
    };
}
