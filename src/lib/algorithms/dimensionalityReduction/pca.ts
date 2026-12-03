import type { DataPoint } from "@/lib/datasets/generateDataset";
import type { AlgorithmResult, AlgorithmSnapshot } from "../types";
import { snapshot, makeResult, mean } from "../shared";

export function runPCA(points: DataPoint[]): AlgorithmResult {
    const snapshots: AlgorithmSnapshot[] = [];

    const mx = mean(points.map((p) => p.x));
    const my = mean(points.map((p) => p.y));

    const centered = points.map((p) => ({
        ...p,
        x: p.x - mx,
        y: p.y - my,
    }));

    snapshots.push(
        snapshot(
            0,
            "initialization",
            "Center the data",
            "Subtract each feature's mean so the dataset is centered around the origin.",
            {
                equation: "Xcentered = X - μ",
                metrics: { meanX: mx, meanY: my },
            },
        ),
    );

    const xx = mean(centered.map((p) => p.x ** 2));
    const yy = mean(centered.map((p) => p.y ** 2));
    const xy = mean(centered.map((p) => p.x * p.y));

    const trace = xx + yy;
    const discriminant = Math.sqrt((xx - yy) ** 2 + 4 * xy ** 2);

    const lambda1 = (trace + discriminant) / 2;
    const lambda2 = (trace - discriminant) / 2;

    let vx = xy;
    let vy = lambda1 - xx;

    if (Math.abs(vx) + Math.abs(vy) < 1e-12) {
        vx = xx >= yy ? 1 : 0;
        vy = xx >= yy ? 0 : 1;
    }

    const norm = Math.hypot(vx, vy);

    vx /= norm;
    vy /= norm;

    const totalVariance = lambda1 + lambda2;
    const explained = totalVariance > 0 ? lambda1 / totalVariance : 0;
    const explained2 = totalVariance > 0 ? lambda2 / totalVariance : 0;
    const pc2x = -vy;
    const pc2y = vx;

    snapshots.push(
        snapshot(
            1,
            "training",
            "Calculate covariance matrix",
            "Compute the covariance matrix to measure relationships between the two features.",
            {
                equation: "Σ = (1/n) XᵀX",
                metrics: {
                    covarianceXX: xx,
                    covarianceXY: xy,
                    covarianceYY: yy,
                },
                details: [
                    { name: "Variance X", value: xx.toFixed(4) },
                    { name: "Covariance XY", value: xy.toFixed(4) },
                    { name: "Variance Y", value: yy.toFixed(4) },
                ],
            },
        ),
    );

    const projection = centered.map((p) => p.x * vx + p.y * vy);

    snapshots.push(
        snapshot(
            2,
            "update",
            "Calculate principal components",
            "Find the eigenvalues and eigenvectors of the covariance matrix. The first principal component has the largest eigenvalue.",
            {
                equation: "Σv = λv",
                principalComponents: {
                    originX: mx,
                    originY: my,
                    pc1: { x: vx, y: vy },
                    pc2: { x: pc2x, y: pc2y },
                },
                metrics: {
                    eigenvalue1: lambda1,
                    eigenvalue2: lambda2,
                    explainedVariance: explained,
                    explainedVariance2: explained2,
                },
                details: [
                    {
                        name: "PC1",
                        value: `(${vx.toFixed(4)}, ${vy.toFixed(4)})`,
                    },
                    { name: "Eigenvalue 1", value: lambda1.toFixed(4) },
                    { name: "Eigenvalue 2", value: lambda2.toFixed(4) },
                    { name: "PC2", value: `(${pc2x.toFixed(4)}, ${pc2y.toFixed(4)})` },
                    { name: "PC1 variance", value: `${(explained * 100).toFixed(2)}%` },
                    { name: "PC2 variance", value: `${(explained2 * 100).toFixed(2)}%` },
                ],
            },
        ),
    );

    snapshots.push(
        snapshot(
            3,
            "evaluation",
            "Project observations",
            "Project each centered observation onto the first principal component. This reduces the two-dimensional data to one dimension.",
            {
                equation: "z = Xcentered · v₁",
                principalComponents: {
                    originX: mx,
                    originY: my,
                    pc1: { x: vx, y: vy },
                    pc2: { x: pc2x, y: pc2y },
                },
                metrics: {
                    explainedVariance: explained,
                    projectedDimensions: 1,
                    originalDimensions: 2,
                    projectionMean: mean(projection),
                },
                details: [
                    {
                        name: "Explained variance",
                        value: `${(explained * 100).toFixed(2)}%`,
                    },
                    { name: "Reduced dimensions", value: "2 → 1" },
                ],
            },
        ),
    );

    return makeResult(
        "PCA",
        snapshots,
        "PCA transforms correlated features into orthogonal principal components ordered by explained variance.",
    );
}
