# EduBridge Senior QA Automation Assessment

Playwright + TypeScript starter implementation for the Moodle e-learning assessment.

## Important status

This repository is a runnable foundation, not a claim that all assessment criteria are complete. Moodle provisioning, full 15 UI journeys, 10 API scenarios, 10 AI evaluations, Newman chaining, multi-browser validation, and a green CI run must be completed and verified against the actual environment before submission. Do not represent placeholder coverage as completed work.

## Prerequisites

- Node.js 20+
- npm
- Access to the Moodle sandbox
- Moodle administrator access to enable web services and create an external service

## Setup

```bash
npm install
npx playwright install
cp .env.example .env
```

Fill `.env` with the credentials and tokens supplied/created for your sandbox. Never commit `.env`.

## Run

```bash
npm run typecheck
npm run lint
npm run test:ui
npm run test:api
AI_MODE=mock npm run test:ai
npm run report
```

Start the mock Study Assistant separately:

```bash
npx tsx ai/server.ts
```

The `tsx` package must be added to devDependencies if you use this command, or compile the TypeScript service with `tsc` and run the generated JavaScript.

## Architecture

- `pages/`: page-level UI abstractions
- `components/`: reusable UI components
- `fixtures/`: custom Playwright fixtures
- `api/`: typed Moodle REST client
- `ai/`: minimal study assistant service
- `data/`: test data and schemas
- `utils/`: shared utilities
- `tests/ui`, `tests/api`, `tests/ai`: independent test suites

## Sandbox constraints

The public Moodle sandbox resets hourly and is shared. Use unique run IDs in every created entity. Provision required test data through the API, isolate each test's data, and clean up in `finally`/fixture teardown. Detect reset-related invalid tokens and report a clear environment failure rather than misclassifying it as a product defect.

## Moodle API note

Moodle may return HTTP 200 with an exception object. The API client checks the response body for `exception`, `errorcode`, and `message` and raises `MoodleApiError`.

## Before submission

1. Complete idempotent Moodle provisioning.
2. Add full typed fixtures and role-specific storage states.
3. Implement and verify all required UI and API scenarios.
4. Complete AI grounding, injection, safety, consistency and golden-dataset checks.
5. Configure CI sharding and report merging.
6. Run the full suite against a freshly reset sandbox.
7. Attach real screenshots, traces, bug evidence and a successful CI URL.
8. Make small meaningful commits and be prepared to explain every line during the live review.
