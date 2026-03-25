# Roadmap

## Phase 1
- Scaffold repo
- Document architecture from Austin thread + Google docs
- Stub read/write adapters
- Add first workflow definitions

## Phase 2
- Implement official Google Ads MCP bridge adapter
- Implement direct Google Ads API query adapter
- Add CSV and markdown artifact writers
- Add local approval artifact flow

## Phase 3
- Implement negative keyword mutation flow
- Implement budget recommendation flow
- Implement weekly review flow
- Add request-id logging and receipts

## Phase 4
- Add tests with stubbed fixtures
- Add example GAQL libraries for common marketer questions
- Add mobile-friendly command surfaces

## Non-goals
- Pretending the official GAQL MCP can mutate data
- Fully autonomous campaign edits without human approval
- Hiding reasoning behind recommendations
