import type { AlgorithmInput, AlgorithmResult } from "./types";
import { makeResult, snapshot } from "./shared";
import { safeParameters } from "./utils";
import { runKMeans } from "./clustering/kmeans";
import { runTree } from "./classification/decisionTrees";
import { runKNN, runNaiveBayes, runSVM } from "./classification/classifiers";
import { runLinearRegression } from "./regression/linearRegression";
import { runPCA } from "./dimensionalityReduction/pca";

export function runAlgorithm(input: AlgorithmInput): AlgorithmResult {
    const params = safeParameters(input.parameters);
    if (!input.points.length) throw new Error("The dataset is empty.");

    switch (input.algorithm) {
        case "K-Means":
            return runKMeans(input.points, params, input.seed);
        case "CART":
        case "C4.5":
            return runTree(input.points, params, input.seed, input.algorithm);
        case "KNN":
            return runKNN(input.points, params, input.seed);
        case "SVM":
            return runSVM(input.points, params, input.seed);
        case "Naive Bayes":
            return runNaiveBayes(input.points, input.seed);
        case "Linear Regression":
            return runLinearRegression(input.points, params);
        case "PCA":
            return runPCA(input.points);
        case "Neural Network":
            return makeResult(
                "Neural Network",
                [
                    snapshot(
                        0,
                        "initialization",
                        "Configure neural network",
                        "Use the dedicated Playground interface to configure hidden layers, choose an activation function, and train the network with backpropagation.",
                        {
                            equation: "a⁽ˡ⁺¹⁾ = φ(W⁽ˡ⁾a⁽ˡ⁾ + b⁽ˡ⁾)",
                            metrics: {
                                inputFeatures: 2,
                                hiddenLayers: 2,
                                outputUnits: 1,
                            },
                        },
                    ),
                ],
                "A multi-layer perceptron learns nonlinear class boundaries through forward propagation, a loss function, backpropagation, and gradient descent.",
            );
    }
}
