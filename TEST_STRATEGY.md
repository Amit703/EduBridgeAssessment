# Test Strategy

## Test pyramid
- Unit: pure utilities, data factories, schema validators and AI evaluation helpers.
- API: Moodle web-service contracts, permissions, boundary conditions, enrolment and cleanup.
- UI: critical user journeys and role-based access. Keep UI tests focused because they are slower.
- AI: groundedness, refusal, prompt injection, privacy, consistency and response contract.

## Test design
Use equivalence partitioning for valid/invalid credentials and user roles; boundary-value analysis for Moodle field limits; decision tables for role permissions; and state-transition testing for assignment states (draft, submitted, graded).

## Test data
Create data through APIs, attach a unique run ID to every entity, isolate per test, and clean up in teardown. Detect hourly reset/token invalidation and fail with an explicit environment message or reprovision.

## Automation exclusions
Do not automate unstable third-party dependencies or subjective visual quality checks as hard pass/fail assertions. Keep exploratory testing for new Moodle workflows and human review for AI answer quality.

## Smoke priorities
Prioritise login, role permissions, course access, assignment submission, grading visibility, critical API authentication and AI academic-integrity refusal.
