export type WorkflowId = 'mine-search-terms' | 'budget-optimization' | 'weekly-review';

export type ApprovalMode = 'required' | 'not-required';

export interface WorkflowRunContext {
  customerId: string;
  loginCustomerId?: string;
  workflowId: WorkflowId;
  lookbackDays?: number;
  campaignIds?: string[];
}

export interface SearchTermRow {
  campaignName: string;
  adGroupName: string;
  keywordText?: string;
  searchTerm: string;
  matchType?: string;
  impressions?: number;
  clicks?: number;
  costMicros?: number;
  conversions?: number;
  ctr?: number;
  reasoning?: string;
  recommendation?: 'exclude' | 'keep' | 'review';
}

export interface MutationPlan {
  kind: 'negative-keywords' | 'budget-update' | 'campaign-status-update';
  approvalMode: ApprovalMode;
  summary: string;
  operations: Array<Record<string, unknown>>;
}
