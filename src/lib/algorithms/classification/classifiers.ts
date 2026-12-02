import type { DataPoint } from "@/lib/datasets/generateDataset";
import type {
    AlgorithmResult,
    AlgorithmParameters,
    AlgorithmSnapshot,
} from "../types";
import {
    snapshot,
    makeResult,
    mean,
    variance,
    distance,
    trainTestSplit,
    accuracy,
} from "../shared";

export function runKNN(
    points: DataPoint[],
    params: AlgorithmParameters,
    seed: number,
): AlgorithmResult {
    const { train, test } = trainTestSplit(points, seed);

    const snapshots: AlgorithmSnapshot[] = [];

    const query = test[0] ?? train[0];

    const ranked = train
        .map((point) => ({
            id: point.id,
            distance: distance(point, query),
            label: point.label,
        }))
        .sort((a, b) => a.distance - b.distance);

    const k = Math.min(params.neighbors, ranked.length);

    snapshots.push(
        snapshot(
            0,
            "initialization",
            "Select query point",
            "Choose an unseen observation and calculate its distance to every training observation.",
            {
                highlightedPointIds: [query.id],
                metrics: {
                    trainingSamples: train.length,
                    queryX: query.x,
                    queryY: query.y,
                },
            },
        ),
    );

    for (let i = 1; i <= k; i++) {
        const neighbors = ranked.slice(0, i);

        snapshots.push(
            snapshot(
                snapshots.length,
                "assignment",
                `Find nearest neighbor ${i}`,
                `The ${i}${i === 1 ? "st" : i === 2 ? "nd" : i === 3 ? "rd" : "th"} nearest observation is ${ranked[i - 1].id}.`,
                {
                    highlightedPointIds: [
                        query.id,
                        ...neighbors.map((p) => p.id),
                    ],
                    metrics: {
                        neighborsFound: i,
                        distance: ranked[i - 1].distance,
                    },
                },
            ),
        );
    }

    const nearest = ranked.slice(0, k);
    const votes = new Map<number, number>();

    nearest.forEach((point) => {
        votes.set(point.label, (votes.get(point.label) ?? 0) + 1);
    });

    const prediction = [...votes.entries()].sort((a, b) => b[1] - a[1])[0][0];

    const correct = prediction === query.label;

    snapshots.push(
        snapshot(
            snapshots.length,
            "evaluation",
            "Classify query point",
            `Majority voting predicts class ${prediction}. Actual class: ${query.label}.`,
            {
                predictions: [prediction],
                highlightedPointIds: [query.id, ...nearest.map((p) => p.id)],
                equation: "ŷ = mode(y₁, y₂, ..., yₖ)",
                metrics: {
                    k,
                    prediction,
                    actual: query.label,
                    correct: correct ? 1 : 0,
                },
                details: nearest.map((p, i) => ({
                    name: `Neighbor ${i + 1}`,
                    value: `Point ${p.id}, distance ${p.distance.toFixed(4)}, class ${p.label}`,
                })),
            },
        ),
    );

    return makeResult(
        "KNN",
        snapshots,
        "KNN classifies an observation using the majority class of its nearest neighbors.",
    );
}

// =============================================
// GAUSSIAN NAIVE BAYES

export function runNaiveBayes(
    points: DataPoint[],
    seed: number,
): AlgorithmResult {
    const { train, test } = trainTestSplit(points, seed);

    const snapshots: AlgorithmSnapshot[] = [];

    const classes = [...new Set(train.map((p) => p.label))];

    const statistics = classes.map((label) => {
        const subset = train.filter((p) => p.label === label);

        return {
            label,
            prior: subset.length / train.length,
            meanX: mean(subset.map((p) => p.x)),
            meanY: mean(subset.map((p) => p.y)),
            varianceX: Math.max(variance(subset.map((p) => p.x)), 1e-6),
            varianceY: Math.max(variance(subset.map((p) => p.y)), 1e-6),
        };
    });

    snapshots.push(
        snapshot(
            0,
            "initialization",
            "Calculate class priors",
            "Estimate the prior probability of each class from the training data.",
            {
                equation: "P(C) = N(C) / N",
                metrics: {
                    classes: classes.length,
                    trainingSamples: train.length,
                },
                details: statistics.map((s) => ({
                    name: `Class ${s.label}`,
                    value: `Prior: ${s.prior.toFixed(4)}`,
                })),
            },
        ),
    );

    snapshots.push(
        snapshot(
            1,
            "training",
            "Estimate Gaussian distributions",
            "Calculate the mean and variance of each feature for every class.",
            {
                equation: "P(x|C) = Gaussian(x; μ, σ²)",
                metrics: {
                    classes: classes.length,
                },
                details: statistics.map((s) => ({
                    name: `Class ${s.label}`,
                    value:
                        `μ=(${s.meanX.toFixed(3)}, ${s.meanY.toFixed(3)}), ` +
                        `σ²=(${s.varianceX.toFixed(3)}, ${s.varianceY.toFixed(3)})`,
                })),
            },
        ),
    );

    const gaussianLog = (
        value: number,
        meanValue: number,
        varianceValue: number,
    ) => {
        return (
            -0.5 *
            (Math.log(2 * Math.PI * varianceValue) +
                (value - meanValue) ** 2 / varianceValue)
        );
    };

    const predict = (point: DataPoint) => {
        const scores = statistics.map((s) => ({
            label: s.label,
            score:
                Math.log(s.prior) +
                gaussianLog(point.x, s.meanX, s.varianceX) +
                gaussianLog(point.y, s.meanY, s.varianceY),
        }));

        scores.sort((a, b) => b.score - a.score);

        return {
            label: scores[0].label,
            scores,
        };
    };

    const predictions = test.map((point) => predict(point).label);
    const actual = test.map((p) => p.label);

    const score = accuracy(actual, predictions);

    const query = test[0];

    if (query) {
        const result = predict(query);

        snapshots.push(
            snapshot(
                2,
                "prediction",
                "Calculate posterior probabilities",
                `The maximum posterior score predicts class ${result.label} for the selected observation.`,
                {
                    highlightedPointIds: [query.id],
                    predictions: [result.label],
                    equation: "P(C|x) ∝ P(C)P(x₁|C)P(x₂|C)",
                    details: result.scores.map((s) => ({
                        name: `Class ${s.label}`,
                        value: `Log posterior: ${s.score.toFixed(4)}`,
                    })),
                    metrics: {
                        prediction: result.label,
                        actual: query.label,
                    },
                },
            ),
        );
    }

    snapshots.push(
        snapshot(
            snapshots.length,
            "evaluation",
            "Evaluate Naive Bayes",
            `Classification accuracy on the test set is ${(score * 100).toFixed(1)}%.`,
            {
                predictions,
                metrics: {
                    accuracy: score,
                    testSamples: test.length,
                },
            },
        ),
    );

    return makeResult(
        "Naive Bayes",
        snapshots,
        "Gaussian Naive Bayes applies Bayes' theorem with conditionally independent Gaussian features.",
    );
}

// =============================================
// LINEAR REGRESSION
// =============================================

export function runSVM(
    points: DataPoint[],
    params: AlgorithmParameters,
    seed: number,
): AlgorithmResult {
    const { train, test } = trainTestSplit(points, seed);

    const snapshots: AlgorithmSnapshot[] = [];

    const labels = [...new Set(train.map((p) => p.label))];

    if (labels.length !== 2) {
        return makeResult(
            "SVM",
            [
                snapshot(
                    0,
                    "evaluation",
                    "SVM requires two classes",
                    "This educational implementation uses a binary linear SVM. Select a two-class dataset.",
                    { metrics: { classes: labels.length } },
                ),
            ],
            "Binary linear SVM requires exactly two classes.",
        );
    }

    const positive = labels[1];

    let w1 = 0;
    let w2 = 0;
    let bias = 0;

    const signed = (p: DataPoint) => (p.label === positive ? 1 : -1);

    const lr = params.learningRate;
    const lambda = params.regularization;

    snapshots.push(
        snapshot(
            0,
            "initialization",
            "Initialize linear SVM",
            "Initialize the separating hyperplane and prepare binary class labels.",
            {
                equation: "f(x) = wᵀx + b",
                metrics: {
                    trainingSamples: train.length,
                    testingSamples: test.length,
                },
            },
        ),
    );

    for (let epoch = 0; epoch < params.epochs; epoch++) {
        let loss = 0;

        train.forEach((point) => {
            const y = signed(point);
            const margin = y * (w1 * point.x + w2 * point.y + bias);

            const oldW1 = w1;
            const oldW2 = w2;

            if (margin < 1) {
                w1 = oldW1 - lr * (lambda * oldW1 - y * point.x);
                w2 = oldW2 - lr * (lambda * oldW2 - y * point.y);
                bias += lr * y;
                loss += 1 - margin;
            } else {
                w1 = oldW1 * (1 - lr * lambda);
                w2 = oldW2 * (1 - lr * lambda);
            }
        });

        if (
            epoch % Math.max(1, Math.floor(params.epochs / 20)) === 0 ||
            epoch === params.epochs - 1
        ) {
            snapshots.push(
                snapshot(
                    snapshots.length,
                    "training",
                    `Optimize margin — epoch ${epoch + 1}`,
                    "Update the weight vector using the hinge-loss objective and L2 regularization.",
                    {
                        equation: "L = max(0, 1 - y(wᵀx+b)) + λ||w||²/2",
                        regressionLine: {
                            slope: Math.abs(w2) < 1e-12 ? Infinity : -w1 / w2,
                            intercept:
                                Math.abs(w2) < 1e-12 ? Infinity : -bias / w2,
                        },
                        metrics: {
                            epoch: epoch + 1,
                            hingeLoss: loss / train.length,
                            weightX: w1,
                            weightY: w2,
                            bias,
                        },
                    },
                ),
            );
        }
    }

    const predictions = test.map((p) =>
        w1 * p.x + w2 * p.y + bias >= 0 ? positive : labels[0],
    );

    const score = accuracy(
        test.map((p) => p.label),
        predictions,
    );

    snapshots.push(
        snapshot(
            snapshots.length,
            "evaluation",
            "Evaluate SVM",
            "Evaluate the linear decision boundary on unseen observations.",
            {
                regressionLine: {
                    slope: Math.abs(w2) < 1e-12 ? Infinity : -w1 / w2,
                    intercept: Math.abs(w2) < 1e-12 ? Infinity : -bias / w2,
                },
                predictions,
                equation: "w₁x₁ + w₂x₂ + b = 0",
                metrics: {
                    accuracy: score,
                    margin: 2 / Math.max(Math.hypot(w1, w2), 1e-12),
                    weightNorm: Math.hypot(w1, w2),
                },
            },
        ),
    );

    return makeResult(
        "SVM",
        snapshots,
        "Linear SVM learns a maximum-margin hyperplane using hinge loss and L2 regularization.",
    );
}

// =============================================
// PUBLIC ENGINE ENTRY
