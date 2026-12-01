import type { AlgorithmParameters } from "./types";

export function safeParameters(parameters: AlgorithmParameters): AlgorithmParameters {
    return {
            ...parameters,
            clusters: Math.max(2, Math.min(8, Math.floor(parameters.clusters))),
            neighbors: Math.max(1, Math.floor(parameters.neighbors)),
            epochs: Math.max(1, Math.floor(parameters.epochs)),
            maxDepth: Math.max(1, Math.floor(parameters.maxDepth)),
            learningRate: Math.max(0.0001, parameters.learningRate),
            tolerance: Math.max(0.000001, parameters.tolerance),
        };
    }
    
    // =============================================
    // K-MEANS INITIALIZATION
    // =============================================
}
