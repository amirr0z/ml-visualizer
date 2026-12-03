"use client";
import { useTheme } from "next-themes";
import AppSidebar from "@/components/layout/AppSidebar";
import AppHeader from "@/components/layout/AppHeader";
import WorkspaceLayout from "@/components/layout/WorkspaceLayout";
import DatasetPanel from "@/components/panels/DatasetPanel";
import ExecutionPanel from "@/components/panels/ExecutionPanel";
import VisualizationPanel from "@/components/panels/VisualizationPanel";
import { useAlgorithmWorkspace } from "@/hooks/useAlgorithmWorkspace";
import { useMounted } from "@/hooks/useMounted";
import { motion } from "motion/react";
export default function Home() {
    const { resolvedTheme, setTheme } = useTheme();
    const mounted = useMounted();
    const w = useAlgorithmWorkspace();
    const networkResetKey = `${w.dataset}:${w.samples}:${w.noise}:${w.seed}`;
    const controls = (
        <>
            <DatasetPanel
                algorithm={w.algorithm}
                dataset={w.dataset}
                setDataset={w.setDataset}
                resetExecution={w.resetExecution}
                samples={w.samples}
                setSamples={w.setSamples}
                noise={w.noise}
                setNoise={w.setNoise}
                seed={w.seed}
                setSeed={w.setSeed}
                parameters={w.parameters}
                updateParameter={w.updateParameter}
                selectedDataset={w.selectedDataset}
            />
            <ExecutionPanel
                algorithm={w.algorithm}
                currentStep={w.currentStep}
                totalSteps={w.totalSteps}
                currentSnapshot={w.currentSnapshot}
                resetExecution={w.resetExecution}
                setCurrentStep={w.setCurrentStep}
                setPlaying={w.setPlaying}
                playing={w.playing}
                togglePlay={w.togglePlay}
            />
        </>
    );
    const visualization = (
        <VisualizationPanel
            selectedDataset={w.selectedDataset}
            algorithm={w.algorithm}
            samples={w.samples}
            currentSnapshot={w.currentSnapshot}
            showLabels={w.showLabels}
            seed={w.seed}
            setSeed={w.setSeed}
            resetExecution={w.resetExecution}
            points={w.data.points}
            result={w.result}
            currentStep={w.currentStep}
            totalSteps={w.totalSteps}
            formatMetric={w.formatMetric}
            guide={w.guide}
            setCurrentStep={w.setCurrentStep}
            setPlaying={w.setPlaying}
            learningRate={w.parameters.learningRate}
            epochs={w.parameters.epochs}
            resetKey={networkResetKey}
        />
    );
    return (
        <motion.main className="app-shell" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
            {w.sidebarOpen && (
                <button
                    className="sidebar-backdrop"
                    aria-label="Close sidebar"
                    onClick={() => w.setSidebarOpen(false)}
                />
            )}
            <AppSidebar
                sidebarOpen={w.sidebarOpen}
                algorithm={w.algorithm}
                selectAlgorithm={w.selectAlgorithm}
                setSidebarOpen={w.setSidebarOpen}
            />
            <section className="app-main">
                <AppHeader
                    algorithm={w.algorithm}
                    sidebarOpen={w.sidebarOpen}
                    setSidebarOpen={w.setSidebarOpen}
                    theme={resolvedTheme}
                    setTheme={setTheme}
                    mounted={mounted}
                />
                <div className="app-content">
                    <WorkspaceLayout
                        controls={controls}
                        visualization={visualization}
                    />
                </div>
            </section>
        </motion.main>
    );
}
