# google-ads-cowork-clone

Open-source clone of the Google Ads Claude/Cowork workflow Austin described on X.

This repo recreates the **actual architecture implied by the thread**:

- **Read path:** Google’s official read-only Google Ads MCP server for GAQL queries
- **Write path:** a separate mutation layer for explicit, approval-gated Google Ads API changes
- **Workflow layer:** reusable paid-search workflows encoded as prompts/specs, such as:
  - mine search terms
  - weekly review
  - budget optimization
  - apply negative keywords
- **Output layer:** auditable CSV + markdown summaries with reasoning per row

## What this is based on

Austin’s thread made a few important things clear:

1. He used the **official GAQL MCP by Google** for querying.
2. GAQL alone is **not enough for writes**. Mutations require separate API calls.
3. The real leverage is not the MCP by itself. It is the combination of:
   - MCP access to reporting data
   - domain-specific workflow instructions
   - approval-gated mutations
   - audit-friendly outputs
4. The workflow is portable across Cowork, Claude Desktop, Claude Code, and mobile/Dispatch-style surfaces.

## Official Google constraints we are honoring

From Google’s docs:

- The official Google Ads MCP server is currently **read-only**.
- It exposes tools like `list_accessible_customers` and `search` for GAQL.
- Writes should go through Google Ads API mutate endpoints.
- `GoogleAdsService.Mutate` supports **temporary resource names** for linked creates.
- `SearchStream` is usually the better option for larger reports.
- API calls need OAuth 2.0 credentials, a developer token, and often `login-customer-id`.

## Repo goals

- Give performance marketers a reusable open-source base
- Preserve **human approval before mutations**
- Make every recommendation explainable and exportable
- Keep the system usable from both desktop and mobile agent surfaces
- Avoid pretending that GAQL read access alone equals campaign management

## Planned architecture

See `docs/architecture.md`.

## Repo layout

- `packages/core` — Google Ads read/write adapters
- `packages/cli` — local CLI to run workflows and approve/apply changes
- `packages/workflows` — workflow specs for search terms, budgets, weekly review
- `packages/shared` — types, schemas, helpers
- `skills/` — optional prompt files or markdown specs mirroring the workflow layer
- `examples/` — sample configs, sample reports, sample approval files
- `docs/` — architecture, roadmap, and implementation notes

## Workflow example

### Mine search terms
1. Query search term performance via official GAQL MCP or direct GAQL adapter
2. Filter terms using workflow rules
3. Evaluate rows with a reasoning rubric
4. Export:
   - `search-terms.csv`
   - `summary.md`
   - `proposed-negatives.json`
5. Require human approval
6. Apply negatives through Google Ads API mutation layer
7. Write mutation receipt with request IDs

## Status

This repo is currently scaffolded with:

- architecture docs
- roadmap
- package structure
- starter TypeScript types
- stubbed read/write interfaces
- first workflow specs

Next step is implementing the adapters and the first end-to-end workflow.
