import type { GoogleAdsReadAdapter } from '@gacc/core';
import type { MutationPlan, SearchTermRow, WorkflowRunContext } from '@gacc/shared';

export async function mineSearchTerms(
  readAdapter: GoogleAdsReadAdapter,
  context: WorkflowRunContext,
): Promise<{ rows: SearchTermRow[]; mutationPlan?: MutationPlan }> {
  const query = `SELECT campaign.name, ad_group.name, search_term_view.search_term, ad_group_criterion.keyword.text, metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions FROM search_term_view WHERE segments.date DURING LAST_30_DAYS`;

  const rows = await readAdapter.runGaql<SearchTermRow>(context.customerId, query);

  return {
    rows,
    mutationPlan: {
      kind: 'negative-keywords',
      approvalMode: 'required',
      summary: 'Proposed negative keywords generated from search term mining run',
      operations: []
    }
  };
}
