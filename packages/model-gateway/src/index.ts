export type ModelProvider = "openai" | "gemini" | "elevenlabs" | "runway" | "kling";

export interface ModelRequest<TInput = unknown> {
  task: string;
  provider: ModelProvider;
  model: string;
  promptId?: string;
  promptVersion?: string;
  input: TInput;
  metadata?: Record<string, unknown>;
}

export interface ModelResponse<TOutput = unknown> {
  output: TOutput;
  usage?: {
    inputTokens?: number;
    outputTokens?: number;
    costUsd?: number;
    latencyMs?: number;
  };
  raw?: unknown;
}

export interface ModelGatewayAdapter<TInput = unknown, TOutput = unknown> {
  provider: ModelProvider;
  run(request: ModelRequest<TInput>): Promise<ModelResponse<TOutput>>;
}

export class ModelGateway {
  private adapters = new Map<ModelProvider, ModelGatewayAdapter>();

  register(adapter: ModelGatewayAdapter) {
    this.adapters.set(adapter.provider, adapter);
  }

  async run<TInput, TOutput>(request: ModelRequest<TInput>) {
    const adapter = this.adapters.get(request.provider);
    if (!adapter) throw new Error(`No model adapter registered for ${request.provider}`);
    const start = Date.now();
    const response = await adapter.run(request);
    return {
      ...response,
      usage: {
        ...response.usage,
        latencyMs: response.usage?.latencyMs ?? Date.now() - start,
      },
    } as ModelResponse<TOutput>;
  }
}

