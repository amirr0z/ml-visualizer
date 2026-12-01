import type { DataPoint } from "@/lib/datasets/generateDataset";
import type { AlgorithmResult, AlgorithmSnapshot, AlgorithmParameters, Centroid, DecisionSplit, DecisionTreeNode } from "../types";
import { snapshot, makeResult, mean, variance, distance, trainTestSplit, accuracy, mse, createRandom } from "../shared";
function initializeCentroids(points: DataPoint[], k: number, method: "random" | "kmeans++", seed: number): Centroid[] {
    const random = createRandom(seed);
    
        if (!points.length) return [];
    
        const chosen: DataPoint[] = [];
    
        const first = points[Math.floor(random() * points.length)];
        chosen.push(first);
    
        while (chosen.length < k) {
            if (method === "random") {
                const remaining = points.filter(
                    p => !chosen.some(c => c.id === p.id)
                );
    
                if (!remaining.length) break;
    
                chosen.push(
                    remaining[Math.floor(random() * remaining.length)]
                );
    
                continue;
            }
    
            const distances = points.map(point => {
                const nearest = Math.min(
                    ...chosen.map(center => distance(point, center))
                );
    
                return nearest ** 2;
            });
    
            const total = distances.reduce((a, b) => a + b, 0);
    
            if (total <= 0) break;
    
            let target = random() * total;
            let selected = points[points.length - 1];
    
            for (let i = 0; i < points.length; i++) {
                target -= distances[i];
    
                if (target <= 0) {
                    selected = points[i];
                    break;
                }
            }
    
            if (chosen.some(p => p.id === selected.id)) break;
    
            chosen.push(selected);
        }
    
        return chosen.map((p, id) => ({
            id,
            x: p.x,
            y: p.y,
        }));
    }
    
    // =============================================
    // K-MEANS
    // =============================================
}

export function runKMeans(points: DataPoint[], params: AlgorithmParameters, seed: number): AlgorithmResult {
    const k = Math.min(params.clusters, points.length);
    
        const snapshots: AlgorithmSnapshot[] = [];
    
        let centroids = initializeCentroids(
            points,
            k,
            params.initialization,
            seed
        );
    
        let previousAssignments: number[] = [];
    
        snapshots.push(snapshot(
            0,
            "initialization",
            "Initialize centroids",
            `Initialize ${k} centroids using ${params.initialization === "kmeans++" ? "K-Means++" : "random initialization"}.`,
            {
                centroids: [...centroids],
                equation: "μ₁, μ₂, ..., μₖ",
                metrics: { clusters: k, inertia: 0 },
            }
        ));
    
        const maxIterations = 50;
    
        for (let iteration = 0; iteration < maxIterations; iteration++) {
            const assignments = points.map(point => {
                let bestCluster = 0;
                let bestDistance = Infinity;
    
                centroids.forEach((center, index) => {
                    const d = distance(point, center);
    
                    if (d < bestDistance) {
                        bestDistance = d;
                        bestCluster = index;
                    }
                });
    
                return bestCluster;
            });
    
            const changed = assignments.some(
                (value, index) => value !== previousAssignments[index]
            );
    
            const inertia = points.reduce((total, point, index) => {
                const center = centroids[assignments[index]];
                return total + distance(point, center) ** 2;
            }, 0);
    
            snapshots.push(snapshot(
                snapshots.length,
                "assignment",
                `Assign points — iteration ${iteration + 1}`,
                "Each observation is assigned to its nearest centroid using Euclidean distance.",
                {
                    assignments: [...assignments],
                    centroids: [...centroids],
                    equation: "Cᵢ = argminⱼ ||xᵢ - μⱼ||²",
                    metrics: {
                        iteration: iteration + 1,
                        inertia,
                        changedPoints: previousAssignments.length
                            ? assignments.filter(
                                (v, i) => v !== previousAssignments[i]
                            ).length
                            : points.length,
                    },
                }
            ));
    
            const updated = centroids.map((center, cluster) => {
                const members = points.filter(
                    (_, index) => assignments[index] === cluster
                );
    
                if (!members.length) return center;
    
                return {
                    id: cluster,
                    x: mean(members.map(p => p.x)),
                    y: mean(members.map(p => p.y)),
                };
            });
    
            const movement = mean(centroids.map(
                (center, index) => distance(center, updated[index])
            ));
    
            centroids = updated;
    
            const updatedInertia = points.reduce((total, point, index) => {
                return total + distance(point, centroids[assignments[index]]) ** 2;
            }, 0);
    
            snapshots.push(snapshot(
                snapshots.length,
                "update",
                `Update centroids — iteration ${iteration + 1}`,
                "Recalculate every centroid as the arithmetic mean of its assigned observations.",
                {
                    assignments: [...assignments],
                    centroids: [...centroids],
                    equation: "μⱼ = (1 / |Cⱼ|) Σ xᵢ",
                    metrics: {
                        iteration: iteration + 1,
                        inertia: updatedInertia,
                        centroidMovement: movement,
                    },
                }
            ));
    
            const converged =
                !changed ||
                movement < params.tolerance;
    
            previousAssignments = [...assignments];
    
            if (converged) {
                snapshots.push(snapshot(
                    snapshots.length,
                    "converged",
                    "K-Means converged",
                    "The cluster assignments no longer change, or centroid movement is below the configured tolerance.",
                    {
                        assignments: [...assignments],
                        centroids: [...centroids],
                        equation: "J = Σᵢ ||xᵢ - μcᵢ||²",
                        metrics: {
                            iteration: iteration + 1,
                            inertia: updatedInertia,
                            clusters: k,
                            centroidMovement: movement,
                        },
                    }
                ));
    
                break;
            }
        }
    
        return makeResult(
            "K-Means",
            snapshots,
            "K-Means groups observations by minimizing within-cluster squared distances."
        );
    }
    
    // =============================================
    // CART / C4.5 DECISION TREE
    // =============================================
    
    type TreeNode = DecisionTreeNode;
}
