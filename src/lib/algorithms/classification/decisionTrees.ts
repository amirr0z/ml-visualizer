import type { DataPoint } from "@/lib/datasets/generateDataset";
import type { AlgorithmResult, AlgorithmSnapshot, AlgorithmParameters, Centroid, DecisionSplit, DecisionTreeNode } from "../types";
import { snapshot, makeResult, mean, variance, distance, trainTestSplit, accuracy, mse, createRandom } from "../shared";
type TreeNode = DecisionTreeNode;
function countTreeSplits(node: TreeNode): number {
    if (!node.feature || !node.left || !node.right) return 0;
    return 1 + countTreeSplits(node.left) + countTreeSplits(node.right);
}
function treePrefix(node: TreeNode, budget: number): TreeNode {
    if (budget <= 0 || !node.feature || !node.left || !node.right) return { prediction: node.prediction };
    const leftBudget = Math.min(countTreeSplits(node.left), budget - 1);
    return { prediction: node.prediction, feature: node.feature, threshold: node.threshold,
        left: treePrefix(node.left, leftBudget),
        right: treePrefix(node.right, Math.max(0, budget - 1 - leftBudget)) };
}

function gini(points: DataPoint[]) {
    if (!points.length) return 0;

    const counts = new Map<number, number>();

    points.forEach(p => {
        counts.set(p.label, (counts.get(p.label) ?? 0) + 1);
    });

    return 1 - [...counts.values()].reduce(
        (sum, count) => sum + (count / points.length) ** 2,
        0
    );
}

function entropy(points: DataPoint[]) {
    if (!points.length) return 0;

    const counts = new Map<number, number>();

    points.forEach(p => {
        counts.set(p.label, (counts.get(p.label) ?? 0) + 1);
    });

    return -[...counts.values()].reduce((sum, count) => {
        const probability = count / points.length;
        return sum + probability * Math.log2(probability);
    }, 0);
}

function majority(points: DataPoint[]) {
    const counts = new Map<number, number>();

    points.forEach(p => {
        counts.set(p.label, (counts.get(p.label) ?? 0) + 1);
    });

    return [...counts.entries()].sort(
        (a, b) => b[1] - a[1]
    )[0]?.[0] ?? 0;
}

function splitScore(
    left: DataPoint[],
    right: DataPoint[],
    parent: DataPoint[],
    criterion: "gini" | "gain-ratio"
) {
    if (!left.length || !right.length) return -Infinity;

    const n = parent.length;
    const weighted =
        (left.length / n) * entropy(left) +
        (right.length / n) * entropy(right);

    if (criterion === "gini") {
        return gini(parent) -
            (left.length / n) * gini(left) -
            (right.length / n) * gini(right);
    }

    const gain = entropy(parent) - weighted;

    const p = left.length / n;
    const q = right.length / n;

    const splitInfo =
        -(p * Math.log2(p) + q * Math.log2(q));

    return splitInfo === 0 ? 0 : gain / splitInfo;
}

function trainTree(
    points: DataPoint[],
    params: AlgorithmParameters,
    criterion: "gini" | "gain-ratio"
) {
    const splits: DecisionSplit[] = [];

    function build(
        subset: DataPoint[],
        depth: number
    ): TreeNode {
        const prediction = majority(subset);

        if (
            depth >= params.maxDepth ||
            subset.length < 4 ||
            gini(subset) < 1e-12
        ) {
            return { prediction };
        }

        let bestScore = 0;
        let best:
            | {
                feature: "x" | "y";
                threshold: number;
                left: DataPoint[];
                right: DataPoint[];
            }
            | undefined;

        for (const feature of ["x", "y"] as const) {
            const values = [...new Set(
                subset.map(p => p[feature])
            )].sort((a, b) => a - b);

            for (let i = 0; i < values.length - 1; i++) {
                const threshold = (values[i] + values[i + 1]) / 2;

                const left = subset.filter(
                    p => p[feature] <= threshold
                );

                const right = subset.filter(
                    p => p[feature] > threshold
                );

                const score = splitScore(
                    left,
                    right,
                    subset,
                    criterion
                );

                if (score > bestScore) {
                    bestScore = score;
                    best = { feature, threshold, left, right };
                }
            }
        }

        if (!best) return { prediction };

        splits.push({
            feature: best.feature,
            threshold: best.threshold,
            depth,
        });

        return {
            prediction,
            feature: best.feature,
            threshold: best.threshold,
            left: build(best.left, depth + 1),
            right: build(best.right, depth + 1),
        };
    }

    return {
        root: build(points, 0),
        splits,
    };
}

function predictTree(node: TreeNode, point: DataPoint): number {
    if (
        !node.feature ||
        node.threshold === undefined ||
        !node.left ||
        !node.right
    ) {
        return node.prediction;
    }

    return point[node.feature] <= node.threshold
        ? predictTree(node.left, point)
        : predictTree(node.right, point);
}

export function runTree(points: DataPoint[], params: AlgorithmParameters, seed: number, algorithm: "CART" | "C4.5"): AlgorithmResult {
    const { train, test } = trainTestSplit(points, seed);
    
        const criterion = algorithm === "CART"
            ? "gini"
            : "gain-ratio";
    
        const snapshots: AlgorithmSnapshot[] = [];
    
        snapshots.push(snapshot(
            0,
            "initialization",
            "Prepare training data",
            `Split the dataset into ${train.length} training and ${test.length} testing observations.`,
            {
                metrics: {
                    trainingSamples: train.length,
                    testingSamples: test.length,
                },
            }
        ));
    
        const { root, splits } = trainTree(
            train,
            params,
            criterion
        );
    
        const predictions = test.map(
            point => predictTree(root, point)
        );
    
        const actual = test.map(p => p.label);
        const score = accuracy(actual, predictions);
    
        for (let i = 0; i < splits.length; i++) {
            const split = splits[i];
    
            snapshots.push(snapshot(
                snapshots.length,
                "training",
                `Create decision split ${i + 1}`,
                `Split on feature ${split.feature.toUpperCase()} at ${split.threshold.toFixed(3)}.`,
                {
                    decisionSplits: splits.slice(0, i + 1),
                    tree: treePrefix(root, i + 1),
                    equation: algorithm === "CART"
                        ? "Gini = 1 - Σ pᵢ²"
                        : "Gain Ratio = Information Gain / Split Information",
                    metrics: {
                        depth: split.depth,
                        splits: i + 1,
                    },
                }
            ));
        }
    
        snapshots.push(snapshot(
            snapshots.length,
            "evaluation",
            "Evaluate decision tree",
            `The tree classifies the held-out observations with ${(score * 100).toFixed(1)}% accuracy.`,
            {
                predictions,
                decisionSplits: splits,
                tree: root,
                metrics: {
                    accuracy: score,
                    depth: Math.max(0, ...splits.map(s => s.depth + 1)),
                    nodes: 1 + splits.length * 2,
                },
            }
        ));
    
        return makeResult(
            algorithm,
            snapshots,
            algorithm === "CART"
                ? "CART uses Gini impurity to select binary splits."
                : "C4.5 uses information gain ratio to select decision splits."
        );
    }
    
    // =============================================
    // K NEAREST NEIGHBORS
    // =============================================
}
