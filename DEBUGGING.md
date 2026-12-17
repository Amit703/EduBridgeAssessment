# Debugging Challenge

## Problems in the supplied junior test

1. Hard-coded credentials in test source.
2. No environment-based configuration.
3. `waitForTimeout(5000)` is a hard wait and causes flakiness.
4. CSS selectors are used where user-facing locators should be preferred.
5. The test relies on existing course data.
6. `nth=0` assumes course ordering and data presence.
7. XPath selector is brittle.
8. `iframe` selection is ambiguous.
9. No assertion that login succeeded before navigating.
10. No test-specific course or assignment is created.
11. No cleanup is performed.
12. `textContent()` is used instead of a retrying web-first assertion.
13. No role-specific storage state or fixture reuse.
14. Test is not designed for parallel execution.
15. No handling of Moodle's hourly sandbox reset.
16. No trace/report-based diagnosis strategy is described.

## Refactoring approach

Use a test-data factory to create a unique course, enrol the student and create the assignment through the API. Authenticate with a role-specific storage state, navigate through page objects and use `getByRole`/`getByLabel`. For the rich-text editor, identify the specific iframe by its accessible title or a documented stable attribute and explain any CSS fallback in a code comment. Assert with `await expect(locator).toHaveText(...)`. Delete created entities in fixture teardown.

## CI root-cause workflow

Open the failed test in the HTML report, inspect the trace timeline, DOM snapshots, network requests and console output. Compare retry traces with the first attempt. Classify the cause as locator, race condition, test data collision, sandbox reset, environment or product defect. Reproduce locally with the same browser/project and preserve evidence.
