export interface PromptDefinition {
  id: string;
  version: string;
  template: string;
  inputArtifacts?: string[];
  outputSchema?: string;
  evals?: string[];
}

export interface RenderedPrompt {
  id: string;
  version: string;
  text: string;
  variables: Record<string, unknown>;
}

export function renderPrompt(definition: PromptDefinition, variables: Record<string, unknown>): RenderedPrompt {
  const text = definition.template.replace(/\{\{\s*([\w.-]+)\s*\}\}/g, (_match, key) => {
    const value = variables[key];
    if (value == null) return "";
    return typeof value === "string" ? value : JSON.stringify(value, null, 2);
  });
  return { id: definition.id, version: definition.version, text, variables };
}

export function stripJsonMarkdownFences(value: string) {
  return value.replace(/```json\n?|\n?```/g, "").trim();
}

export function parseJsonFromModel<T = unknown>(value: string): T {
  const cleaned = stripJsonMarkdownFences(value);
  try {
    return JSON.parse(cleaned) as T;
  } catch {
    const objectMatch = cleaned.match(/\{[\s\S]*\}/);
    const arrayMatch = cleaned.match(/\[[\s\S]*\]/);
    const match = objectMatch || arrayMatch;
    if (!match) throw new Error("Could not find JSON in model output");
    return JSON.parse(match[0]) as T;
  }
}

