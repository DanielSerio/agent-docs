# Documentation Workflow

This document is used to document the documentation workflow. By workflow, we mean the process of creating, updating, and maintaining documentation for the project. This document outlines the "command interface" that the documentation agent uses to interact with the documentation.

## Documentation Agent Command Dictionary

`generate` - Generate documentation for a feature.
`archive` - Archive all completed feature documentation.
`audit` - Audit the codebase (or feature) against our documentation, particularly our core principles.

## Feature Documentation Workflow Life-cycle

A user may request that the agent `generate` documentation for a feature.

The agent will then create a new spec file (in Gherkin) for the feature at `docs/specs/[feature-name].feature`. The spec should be as simple as possible.

The agent will then create a new tasks file (in Markdown) for the feature at `docs/tasks/[feature-name].md`. The tasks should be as simple as possible. The tasks should not include any implementation details such as code snippets or technical details.

The agent may optionally create a new implementation file (in Markdown) for the feature at `docs/impl/[feature-name].md`. The implementation file will include any implementation details such as code snippets or technical details.

## Audit Life-cycle

A user may request that the agent `audit` the codebase (or feature).

The agent will then audit the codebase (or feature) against our documentation, particularly our core principles.

The agent will overwrite the contents of `docs/AUDIT.md` with the audit results (as addressable items).

The user will request that the agent address the audit items.

The agent should adress the items one-by-one, and completely delete the item from `docs/AUDIT.md` when it has been addressed. When all audit items have been addressed, the audit file should be completely empty. This will serve as progress tracking for the audit resolution process.

## Archiving Life-cycle

A user may request that the agent `archive` all completed feature documentation.

The agent will then archive all completed feature documentation. For each completed feature, the agent will:

1. Create a minimal summary of the feature being archived. This summary should not exceed 1 paragraph.
2. check the line count of the summary file at `docs/SUMMARY-{N}.md`. The current file is the one with the highest number.
3. If the line count + the new summary exceeds 500 lines, the agent will create a new summary file at `docs/SUMMARY-{N+1}.md` and append the new summary to it.
4. Otherwise, the agent will append the new summary to the current summary file at `docs/SUMMARY-{N}.md`.
5. Delete the spec, tasks, and implementation files for the feature being archived.
