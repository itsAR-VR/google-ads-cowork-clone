# Architecture

## Source architecture inferred from the X thread

Austin’s setup is not just “an MCP server”. It is a 4-layer system:

1. **Data access layer**
   - Official Google Ads MCP server from Google
   - Used for GAQL queries, account discovery, reporting
   - Read-only

2. **Workflow intelligence layer**
   - Skills / structured prompts for specific paid search jobs
   - Examples mentioned or implied in the thread:
     - mine search terms
     - budget optimizations
     - weekly reviews
     - search-term methodology
   - These encode marketer judgment, not just API mechanics

3. **Mutation layer**
   - Separate write path for Google Ads API mutations
   - Used to apply negatives, budgets, campaign changes, etc.
   - Explicit approval required before execution

4. **Presentation layer**
   - Human-readable summaries
   - CSV output with row-level reasoning
   - Works on desktop and mobile agent surfaces

## Why the repo should separate read and write

Google’s official MCP server is currently read-only. That means a faithful open-source clone should **not** pretend writes come from the MCP itself.

Instead:

- `read adapter` handles GAQL searches and metadata
- `write adapter` handles mutations against Google Ads API
- workflows can use one or both

## Proposed implementation

### A. Read adapter

Responsibilities:
- list accessible customers
- run GAQL
- validate useful field combos
- stream large reports

Preferred modes:
- MCP-backed mode using Google’s official server
- direct API fallback for environments without MCP

### B. Write adapter

Responsibilities:
- add negative keywords
- update budgets
- pause/enable campaigns or ad groups
- create linked resources when needed

Guardrails:
- dry-run by default
- approval artifact required for execution
- log request IDs and mutated resources
- support `validate_only`

### C. Workflow engine

Each workflow should define:
- inputs
- required queries
- transformation logic
- evaluation rubric
- output files
- optional mutation plan
- approval policy

### D. Outputs

Each run should write a folder such as:

`runs/2026-03-25T10-33-00Z-mine-search-terms/`

Containing:
- `summary.md`
- `rows.csv`
- `mutation-plan.json`
- `approval-request.md`
- `mutation-receipt.json`

## First workflows to implement

### 1. mine-search-terms
Goal:
- find wasteful or irrelevant search terms
- explain why each row was flagged
- optionally convert approved rows into negatives

Inputs:
- customer id
- campaign filter
- lookback window
- spend threshold
- conversions threshold

Outputs:
- ranked CSV
- summary markdown
- optional negative keyword mutation plan

### 2. budget-optimization
Goal:
- detect campaigns constrained by budget or low efficiency
- recommend budget shifts or caps
- optionally apply approved updates

Key fields:
- campaign_budget.amount_micros
- metrics.cost_micros
- metrics.conversions
- metrics.conversions_value
- search impression share metrics when relevant

### 3. weekly-review
Goal:
- produce a concise paid search review
- compare current window vs previous period
- surface risks and recommended actions

## Google Ads API notes that matter here

### Mutations
Use:
- resource-specific mutate services for simple updates
- `GoogleAdsService.Mutate` for grouped, linked operations
- `BatchJobService` for larger bulk changes

### Temporary resource names
Use negative resource IDs when creating linked resources in one request.

### Streaming
Prefer `SearchStream` for larger reports.

### Auth
Expect:
- OAuth access token or service account flow
- developer token
- `login-customer-id` for manager-account execution

## UX principle

The important UX from the thread is:
- natural-language workflow entry
- structured outputs
- explicit write approval
- marketer-friendly defaults

The repo should preserve that, even outside Cowork.
