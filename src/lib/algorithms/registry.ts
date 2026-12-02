import type { AlgorithmName } from "./types";
import { algorithmGroups } from "./catalog";
export { algorithmGroups } from "./catalog";
export const algorithmRegistry: { name: AlgorithmName; group: string }[] =
    algorithmGroups.flatMap((group) =>
        group.algorithms.map((name) => ({
            name: name as AlgorithmName,
            group: group.name,
        })),
    );
export function getAlgorithmGroup(name: AlgorithmName): string | undefined {
    return algorithmRegistry.find((item) => item.name === name)?.group;
}
