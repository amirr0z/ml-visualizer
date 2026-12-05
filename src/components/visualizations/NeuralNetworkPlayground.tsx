"use client";
import { createPortal } from "react-dom";
import { motion } from "motion/react";
import type { DataPoint } from "@/lib/datasets/generateDataset";
import { useMounted } from "@/hooks/useMounted";
import { useNeuralNetwork } from "@/hooks/useNeuralNetwork";
import NeuralNetworkControls from "@/components/visualizations/neural-network/NeuralNetworkControls";
import NeuralNetworkExecution from "@/components/visualizations/neural-network/NeuralNetworkExecution";
import NetworkArchitecture from "@/components/visualizations/neural-network/NetworkArchitecture";
import DecisionBoundary from "@/components/visualizations/neural-network/DecisionBoundary";
import TrainingSummary from "@/components/visualizations/neural-network/TrainingSummary";
import type { Activation } from "@/lib/neural-network/types";
export default function NeuralNetworkPlayground({
    points,
    learningRate,
    epochs,
    seed,
}: {
    points: DataPoint[];
    learningRate: number;
    epochs: number;
    seed: number;
}) {
    const mounted = useMounted();
    const nn = useNeuralNetwork(points, learningRate, epochs, seed);
    const changeActivation = (value: Activation) => {
        nn.setActivation(value);
        nn.reset();
    };
    const controls = (
        <NeuralNetworkControls
            activation={nn.activation}
            setActivation={changeActivation}
            sizes={nn.sizes}
            setSizes={nn.setSizes}
            applyArchitecture={nn.applyArchitecture}
            frame={nn.frame}
        />
    );
    const execution = (
        <NeuralNetworkExecution
            step={nn.step}
            epochs={epochs}
            historyLength={nn.history.length}
            playing={nn.playing}
            setPlaying={nn.setPlaying}
            setStep={nn.setStep}
            reset={nn.reset}
            next={nn.next}
            error={nn.error}
        />
    );
    return (
        <>
            {mounted &&
                document.getElementById("neural-network-controls-slot") &&
                createPortal(
                    controls,
                    document.getElementById("neural-network-controls-slot")!,
                )}
            {mounted &&
                document.getElementById("neural-network-execution-slot") &&
                createPortal(
                    execution,
                    document.getElementById("neural-network-execution-slot")!,
                )}
            <motion.div className="space-y-5" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                <NetworkArchitecture frame={nn.frame} />
                <DecisionBoundary
                    grid={nn.grid}
                    points={points}
                    positive={nn.positive}
                    playing={nn.playing}
                    epoch={nn.frame.epoch}
                />
                <TrainingSummary
                    frame={nn.frame}
                    step={nn.step}
                    pointCount={points.length}
                />
            </motion.div>
        </>
    );
}
