import type { DataPoint } from "@/lib/datasets/generateDataset";
import type { AlgorithmResult, AlgorithmSnapshot, AlgorithmParameters, Centroid, DecisionSplit, DecisionTreeNode } from "../types";
import { snapshot, makeResult, mean, variance, distance, trainTestSplit, accuracy, mse, createRandom } from "../shared";
function runLinearRegression(
    points: DataPoint[],
    params: AlgorithmParameters
): AlgorithmResult {
    const snapshots: AlgorithmSnapshot[] = [];

    const xMean = mean(points.map(p => p.x));
    const yMean = mean(points.map(p => p.y));

    let slope = 0;
    let intercept = yMean;

    snapshots.push(snapshot(
        0,
        "initialization",
        "Initialize regression model",
        "Start with a horizontal line at the mean target value.",
        {
            regressionLine: { slope, intercept },
            equation: "ŷ = wx + b",
            metrics: {
                mse: mse(
                    points.map(p => p.y),
                    points.map(() => intercept)
                )
            },
        }
    ));

    const learningRate = params.learningRate;

    for (let epoch = 0; epoch < params.epochs; epoch++) {
        let gradientW = 0;
        let gradientB = 0;

        points.forEach(point => {
            const prediction = slope * point.x + intercept;
            const error = prediction - point.y;

            gradientW += error * point.x;
            gradientB += error;
        });

        gradientW = (2 / points.length) * gradientW;
        gradientB = (2 / points.length) * gradientB;

        slope -= learningRate * gradientW;
        intercept -= learningRate * gradientB;

        const predictions = points.map(
            p => slope * p.x + intercept
        );

        const error = mse(
            points.map(p => p.y),
            predictions
        );

        if (
            epoch % Math.max(1, Math.floor(params.epochs / 20)) === 0 ||
            epoch === params.epochs - 1
        ) {
            snapshots.push(snapshot(
                snapshots.length,
                "training",
                `Gradient descent — epoch ${epoch + 1}`,
                "Update slope and intercept using the gradients of mean squared error.",
                {
                    regressionLine: { slope, intercept },
                    equation: "w ← w - α(∂MSE/∂w)",
                    metrics: {
                        epoch: epoch + 1,
                        mse: error,
                        slope,
                        intercept,
                    },
                }
            ));
        }

        if (Math.abs(gradientW) + Math.abs(gradientB) < params.tolerance) {
            break;
        }
    }

    const predictions = points.map(
        p => slope * p.x + intercept
    );

    const actual = points.map(p => p.y);

    const residual = mse(actual, predictions);

    const total = variance(actual) * actual.length;

    const r2 = total === 0
        ? 0
        : 1 - (residual * actual.length) / total;

    snapshots.push(snapshot(
        snapshots.length,
        "evaluation",
        "Evaluate regression model",
        "Measure the final prediction error and coefficient of determination.",
        {
            regressionLine: { slope, intercept },
            equation: `ŷ = ${slope.toFixed(4)}x + ${intercept.toFixed(4)}`,
            metrics: {
                mse: residual,
                r2,
                slope,
                intercept,
            },
        }
    ));

    return makeResult(
        "Linear Regression",
        snapshots,
        "Linear regression learns a line by minimizing mean squared prediction error."
    );
}

// =============================================
// PCA — TWO DIMENSIONS
// =============================================
