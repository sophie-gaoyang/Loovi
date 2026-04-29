export interface ExperimentVariant {
  id: string;
  experimentId: string;
  changedVariables: Record<string, unknown>;
  controlledVariables: Record<string, unknown>;
  artifactIds: string[];
}

export function createVariantId(changedVariables: Record<string, unknown>) {
  return Object.entries(changedVariables)
    .map(([key, value]) => `${key}_${String(value).toLowerCase().replace(/[^a-z0-9]+/g, "_")}`)
    .join("__");
}

export function compareVariantVariables(a: ExperimentVariant, b: ExperimentVariant) {
  const changedKeys = new Set([...Object.keys(a.changedVariables), ...Object.keys(b.changedVariables)]);
  return [...changedKeys].filter((key) => a.changedVariables[key] !== b.changedVariables[key]);
}

