import type { MutationPlan, WorkflowRunContext } from '@gacc/shared';

export interface GoogleAdsReadAdapter {
  listAccessibleCustomers(): Promise<Array<{ customerId: string; name?: string }>>;
  runGaql<T = unknown>(customerId: string, query: string): Promise<T[]>;
  searchStream?<T = unknown>(customerId: string, query: string): AsyncIterable<T>;
}

export interface GoogleAdsWriteAdapter {
  validate(plan: MutationPlan, context: WorkflowRunContext): Promise<{ ok: boolean; warnings?: string[] }>;
  apply(plan: MutationPlan, context: WorkflowRunContext): Promise<{ ok: boolean; requestIds: string[] }>;
}

export class StubReadAdapter implements GoogleAdsReadAdapter {
  async listAccessibleCustomers() {
    return [];
  }

  async runGaql<T>(_customerId: string, _query: string): Promise<T[]> {
    return [];
  }
}

export class StubWriteAdapter implements GoogleAdsWriteAdapter {
  async validate() {
    return { ok: true, warnings: ['stub adapter: no real validation yet'] };
  }

  async apply() {
    throw new Error('Write adapter not implemented. This repo intentionally requires explicit implementation before live mutations.');
  }
}
