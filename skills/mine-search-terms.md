# mine-search-terms

## Intent
Find wasteful or irrelevant search terms, explain the reasoning, and optionally produce a negative keyword mutation plan.

## Workflow rules
- Start with a defined lookback window
- Pull search terms with campaign, ad group, keyword, match type, and core metrics
- Sort by spend descending to surface the heavy hitters first
- Ignore already-added or already-excluded terms when the source query includes those flags
- Compare search term intent against the keyword and campaign intent
- Label each candidate as keep, review, or exclude
- Always include a reasoning column for auditability

## Output format
- summary markdown
- csv with reasoning per row
- optional mutation-plan json

## Mutation policy
- Never auto-apply by default
- Require explicit human approval before adding negatives
