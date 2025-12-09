# agent-docs

This script is used to generate documentation for AI agents.

## Format

This should be a CLI application.

### CLI Usage

The CLI should be used in the root directory of this project. When the `init` command is run, the CLI will look for a `agent-docs.config.json` file in the root directory of the project. If it does not exist, the CLI will display an error message and exit.

### Configuration

The `agent-docs.config.json` file should have the following structure:

```json
{
  "project": {
    "name": {
      "url": "string",
      "verbose": "string"
    },
    "version": "string",
    "description": {
      "summary": "string",
      "verbose": "string"
    },
    "agent-config": [
      // optional
      {
        "name": "string", //ex. claude
        "role": "string" //ex. Senior Software Engineer
      },
      {
        "name": "string", //ex. codex
        "role": "string" //ex. Documentation Writer
      },
      {
        "name": "string", //ex. gemini
        "role": "string" //ex. Auditor/Reviewer
      }
      // ...
    ]
  }
}
```

#### agent-config

The `agent-config` array is optional. If it is present, the application will create separate prompt documents for each agent. The `project.md` file will either show the general role (Your Role section) or specific sections for each agent that simply link to the prompt documents. This is conditional on the `agent-config` array being present.

## General Design

using the users config file as well as the `template` directory, the application should generate documentation for the project. The application should fill in the placeholders in the template files with the information from the config file. The application should then save the generated files to the `docs` directory.

### Documentation Types

- **Evolving**: These are documents/directories that are expected to change over time. Examples include implementation, specification, and task documents.
- **Static**: These are documents that are not expected to change over time. Examples include core documents.

### File Structure

Below is a diagram of this repositories file structure:

```
  lib/
    utils/                 # utility functions
    cli/                   # cli commands
  template/                # template files
    archive/               # [EVOLVING] archived feature documentation files
      SUMMARY-{N}.md       # [EVOLVING] summary of archived feature documentation files
    core/                  # [STATIC] core documentation files
    impl/                  # [EVOLVING] implementation template files
    specs/                 # [EVOLVING] specification template files
    tasks/                 # [EVOLVING] task template files
    AUDIT.md               # [EVOLVING] Current audit report file
  index.ts                 # main application file
```

## Suggested Project Structure (code + tooling)

- `index.ts`: thin CLI bootstrap delegating to command handlers.
- `lib/cli/`: CLI command handlers (e.g., `init.ts`, `generate.ts`) orchestrating parsing, validation, and generation.
- `lib/config/`: config loader and Zod schemas (`schema.ts`, `loader.ts`) to validate `agent-docs.config.json`.
- `lib/templates/`: template discovery and rendering (`resolver.ts`, `writer.ts`, `pathing.ts`) plus placeholder replacement helpers.
- `lib/logging.ts` and `lib/errors.ts`: small logging helpers and typed errors for consistent exit codes.
- `lib/utils/`: pure, side-effect-free helpers (strings, paths) used across the CLI.
- `template/`: existing templates; keep new files kebab-case and retain `[{section.key}]` placeholders.
- `docs/`: generated output (create on demand; usually gitignored).
- `tests/` or colocated `*.test.ts`: fast unit tests with small fixtures under `tests/fixtures/`.
- `scripts/`: optional Bun scripts for CI/release helpers.
- `.eslintrc.*` / `.prettierrc`: lint/format config aligned with `eslint`, `@typescript-eslint/*`, `eslint-config-standard`, and `prettier`.
