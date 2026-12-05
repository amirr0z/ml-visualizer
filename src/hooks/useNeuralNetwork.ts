"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import type { DataPoint } from "@/lib/datasets/generateDataset";
import { forward, init } from "@/lib/neural-network/math";
import { trainOne } from "@/lib/neural-network/training";
import type {
    Activation,
    Frame,
    NetworkStats,
    TrainingPoint,
} from "@/lib/neural-network/types";
export function useNeuralNetwork(
    points: DataPoint[],
    learningRate: number,
    epochs: number,
    seed: number,
) {
    const [activation, setActivation] = useState<Activation>("tanh");
    const [sizes, setSizes] = useState([4, 3]);
    const [arch, setArch] = useState(0);
    const [history, setHistory] = useState<Frame[]>(() => [
        { network: init([2, 4, 3, 1], seed), loss: Math.LN2, epoch: 0 },
    ]);
    const [step, setStep] = useState(0);
    const [playing, setPlaying] = useState(false);
    const [error, setError] = useState("");
    const framesRef = useRef<Frame[]>(history);
    const stepRef = useRef(0);
    const trainRef = useRef<() => void>(() => {});
    const labels = useMemo(
        () =>
            [...new Set(points.map((point) => point.label))].sort(
                (a, b) => a - b,
            ),
        [points],
    );
    const positive = labels[labels.length - 1] ?? 1;
    const stats = useMemo<NetworkStats>(() => {
        const mx =
            points.reduce((sum, point) => sum + point.x, 0) /
            Math.max(1, points.length);
        const my =
            points.reduce((sum, point) => sum + point.y, 0) /
            Math.max(1, points.length);
        return {
            mx,
            my,
            sx:
                Math.sqrt(
                    points.reduce(
                        (sum, point) => sum + (point.x - mx) ** 2,
                        0,
                    ) / Math.max(1, points.length),
                ) || 1,
            sy:
                Math.sqrt(
                    points.reduce(
                        (sum, point) => sum + (point.y - my) ** 2,
                        0,
                    ) / Math.max(1, points.length),
                ) || 1,
        };
    }, [points]);
    const data = useMemo<TrainingPoint[]>(
        () =>
            points.map((point) => ({
                x: (point.x - stats.mx) / stats.sx,
                y: (point.y - stats.my) / stats.sy,
                target: point.label === positive ? 1 : 0,
            })),
        [points, stats, positive],
    );
    function reset(architecture = arch) {
        const frame: Frame = {
            network: init([2, ...sizes, 1], seed + architecture),
            loss: Math.LN2,
            epoch: 0,
        };
        framesRef.current = [frame];
        setHistory([frame]);
        stepRef.current = 0;
        setStep(0);
        setPlaying(false);
        setError("");
    }
    const resetRef = useRef(reset);
    useEffect(() => {
        resetRef.current = reset;
    }, [reset]);
    useEffect(() => {
        resetRef.current();
    }, [points]);
    function applyArchitecture() {
        const nextArchitecture = arch + 1;
        setArch(nextArchitecture);
        reset(nextArchitecture);
    }
    const frame =
        history[Math.min(step, Math.max(0, history.length - 1))] ?? history[0];
    function goToStep(value: number) {
        stepRef.current = value;
        setStep(value);
        setPlaying(false);
    }
    function next() {
        setError("");
        if (stepRef.current < framesRef.current.length - 1) {
            const nextStep = stepRef.current + 1;
            stepRef.current = nextStep;
            setStep(nextStep);
            if (nextStep >= epochs) setPlaying(false);
            return;
        }
        if (stepRef.current >= epochs) {
            setPlaying(false);
            return;
        }
        try {
            const result = trainOne(
                framesRef.current[framesRef.current.length - 1].network,
                data,
                activation,
                learningRate,
            );
            const nextFrame: Frame = {
                ...result,
                epoch:
                    framesRef.current[framesRef.current.length - 1].epoch + 1,
            };
            const allFrames = [...framesRef.current, nextFrame];
            framesRef.current = allFrames;
            stepRef.current = allFrames.length - 1;
            setHistory(allFrames);
            setStep(allFrames.length - 1);
            if (nextFrame.epoch >= epochs) setPlaying(false);
        } catch (caught) {
            setError(
                caught instanceof Error ? caught.message : "Training failed",
            );
            setPlaying(false);
        }
    }
    useEffect(() => {
        trainRef.current = next;
    });
    useEffect(() => {
        if (!playing) return;
        const id = window.setInterval(() => trainRef.current(), 120);
        return () => window.clearInterval(id);
    }, [playing]);
    const grid = useMemo(() => {
        const cells: { x: number; y: number; v: number }[] = [];
        for (let iy = 0; iy < 30; iy++) {
            for (let ix = 0; ix < 30; ix++) {
                const rawX = -1.5 + (ix * 3) / 29;
                const rawY = 1.5 - (iy * 3) / 29;
                const nx = (rawX - stats.mx) / stats.sx;
                const ny = (rawY - stats.my) / stats.sy;
                cells.push({
                    x: ix,
                    y: iy,
                    v: forward(frame.network, nx, ny, activation).out,
                });
            }
        }
        return cells;
    }, [frame, activation, stats]);
    return {
        activation,
        setActivation,
        sizes,
        setSizes,
        applyArchitecture,
        history,
        step,
        setStep: goToStep,
        playing,
        setPlaying,
        error,
        reset,
        next,
        frame,
        positive,
        stats,
        grid,
    };
}
