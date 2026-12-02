import type { DataPoint } from "@/lib/datasets/generateDataset";
export type Activation = "tanh" | "relu" | "sigmoid" | "linear";
export type Network = { weights: number[][][]; biases: number[][] };
export type Frame = { network: Network; loss: number; epoch: number };
export type TrainingPoint = { x: number; y: number; target: number };
export type NetworkStats = { mx: number; my: number; sx: number; sy: number };
export type { DataPoint };
