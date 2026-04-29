export interface Artifact<T = unknown> {
  id: string;
  type: string;
  version: number;
  status: "draft" | "review" | "approved" | "rejected" | "superseded";
  data: T;
  parentArtifactIds?: string[];
  createdAt: string;
}

export interface ArtifactRepository {
  write<T>(artifact: Artifact<T>): Promise<Artifact<T>>;
  read<T>(id: string): Promise<Artifact<T> | null>;
  listByType<T>(type: string): Promise<Array<Artifact<T>>>;
}

export class MemoryArtifactRepository implements ArtifactRepository {
  private artifacts = new Map<string, Artifact>();

  async write<T>(artifact: Artifact<T>) {
    this.artifacts.set(artifact.id, artifact);
    return artifact;
  }

  async read<T>(id: string) {
    return (this.artifacts.get(id) as Artifact<T> | undefined) || null;
  }

  async listByType<T>(type: string) {
    return [...this.artifacts.values()].filter((artifact) => artifact.type === type) as Array<Artifact<T>>;
  }
}

export function createArtifact<T>(
  input: Omit<Artifact<T>, "createdAt" | "version" | "status"> & Partial<Pick<Artifact<T>, "createdAt" | "version" | "status">>,
): Artifact<T> {
  return {
    version: 1,
    status: "draft",
    createdAt: new Date().toISOString(),
    ...input,
  };
}

