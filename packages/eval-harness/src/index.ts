export type GateStatus = "pass" | "fail" | "warn" | "waived";

export interface GateResult {
  gateId: string;
  status: GateStatus;
  message: string;
  details?: Record<string, unknown>;
}

export function requiredFieldsGate(gateId: string, artifact: Record<string, unknown>, fields: string[]): GateResult {
  const missing = fields.filter((field) => artifact[field] == null || artifact[field] === "");
  if (missing.length) {
    return { gateId, status: "fail", message: `Missing required fields: ${missing.join(", ")}`, details: { missing } };
  }
  return { gateId, status: "pass", message: "Required fields are present." };
}

export function sceneGraphGate(sceneGraph: { scenes?: Array<Record<string, unknown>> }): GateResult {
  const scenes = sceneGraph.scenes || [];
  if (!scenes.length) return { gateId: "scene_gate", status: "fail", message: "Scene graph has no scenes." };
  const missingPurpose = scenes.filter((scene) => !scene.purpose).length;
  const missingNarration = scenes.filter((scene) => !scene.narration).length;
  const missingPrompt = scenes.filter((scene) => !scene.visualPrompt && !scene.description).length;
  if (missingPurpose || missingNarration || missingPrompt) {
    return {
      gateId: "scene_gate",
      status: "fail",
      message: "One or more scenes are incomplete.",
      details: { missingPurpose, missingNarration, missingPrompt },
    };
  }
  return { gateId: "scene_gate", status: "pass", message: "Scene graph is ready for asset generation." };
}

