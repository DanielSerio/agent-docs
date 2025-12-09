# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

agent-docs is a CLI tool for generating AI agent documentation from templates and configuration files. The tool reads `agent-docs.config.json` in the project root and generates structured documentation into a `docs/` directory based on templates in `template/`.

**Important distinction:** The CLI itself only has an `init` command (or similar) to generate the documentation. The generated documentation describes a workflow with `generate`, `archive`, and `audit` commands that AI agents should follow when working with the documentation - these are not CLI commands.

## Build and Development Commands

**Install dependencies:**
```bash
bun install
```

**Run the CLI locally:**
```bash
bun run index.ts -- init
# Or with a custom config path:
bun run index.ts -- init --config path/to/config.json
```

**Run tests (when added):**
```bash
bun test
```

### CLI Flags

**`--config <path>`** - Specify custom config file path (default: `agent-docs.config.json`)
**`--template <path>`** - Specify custom template directory (default: `template/`)
**`--out <path>`** - Specify output directory (default: `docs/`)
**`--dry-run`** - Log actions without writing files
**`--force`** - Overwrite existing output directory without prompting

**Important behaviors:**
- Without `--force`, the CLI fails if `docs/` exists with error: "Output directory already exists. Use --force to overwrite or --out to specify a different directory"
- With `--force`, all existing files are silently overwritten
- Template discovery only processes `.md` files using pattern `template/**/*.md`

## Project Architecture

### Directory Structure

- `index.ts` - CLI entry point and bootstrap
- `lib/` - Core implementation modules
  - `lib/cli/` - Command handlers (primarily `init` command)
  - `lib/config/` - Config loading and Zod schemas for validation
  - `lib/templates/` - Template discovery, rendering, placeholder replacement (only `.md` files)
  - `lib/utils/` - Pure helper functions (strings, paths)
  - `lib/logging.ts` - Logging helpers
  - `lib/errors.ts` - Typed error handling
- `template/` - Template files with placeholder tokens
  - `template/core/` - Static core documentation templates
  - `template/impl/` - Implementation template files (evolving)
  - `template/specs/` - Specification template files (evolving)
  - `template/tasks/` - Task template files (evolving)
  - `template/archive/` - Archived feature documentation (evolving)
  - `template/AUDIT.md` - Audit report template (evolving)
- `docs/` - Generated output directory (created on demand, typically gitignored)

### Key Concepts

**Template Placeholder Pattern:**
Templates use `[{section.key}]` format for placeholders that get replaced with values from `agent-docs.config.json`. Maximum nesting depth is 3 levels: `entity.property.subproperty`. Examples:
- `[{project.name.verbose}]`
- `[{project.version}]`
- `[{project.description.verbose}]`

Unknown or missing placeholders cause hard failure with a clear error message.

**Documentation Types:**
- **Static**: Core documents that don't change (e.g., `template/core/`)
- **Evolving**: Documents expected to change over time (e.g., `impl/`, `specs/`, `tasks/`, `archive/`)

**Multi-Agent Support:**
When `agent-config` array is present in config, each agent gets their own `docs/[AGENT_NAME].md` file (e.g., `docs/claude.md`, `docs/codex.md`). The main `docs/project.md` file references these agent-specific documents.

### Configuration Schema

The `agent-docs.config.json` must be in the project root with this structure:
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
    "agent-config": [  // optional
      {
        "name": "string",
        "role": "string"
      }
    ]
  }
}
```

## Coding Standards

**TypeScript:**
- ESM modules with strict mode enabled
- Target ESNext, use bundler resolution
- Explicit imports, avoid default exports in utilities
- Use type inference over explicit types where possible
- Never use `any` or `enum` types; prefer literal union types

**Naming Conventions:**
- camelCase for variables/functions
- PascalCase for types/classes
- kebab-case for filenames (including new templates)
- 2-space indentation

**Architecture Principles:**
- Keep CLI handlers thin; delegate to focused modules
- Isolate filesystem effects in narrow helpers for testability
- Config validation should use Zod schemas
- Errors should be typed and provide clear exit codes

**Template Files:**
- Use kebab-case for new template filenames
- Preserve `[{section.key}]` placeholder format
- Document evolving vs static classification

## Testing Guidelines

- Place tests beside code (`lib/foo.test.ts`) or in `tests/` directory
- Use small fixtures under `tests/fixtures/` for config testing
- Cover error paths: missing config, unknown placeholders, absent template dirs
- Keep tests fast and self-contained
- Ensure `bun test` passes before commits

## AI Agent Workflow (Described in Generated Docs)

The generated documentation describes a workflow lifecycle for AI agents with three main commands. These are NOT CLI commands - they are instructions for AI agents working within the generated documentation:

**`generate`** - AI agent creates feature documentation (spec, tasks, and optionally implementation files)
**`archive`** - AI agent archives completed features to `SUMMARY-{N}.md` files
**`audit`** - AI agent audits codebase against core principles, writes results to `AUDIT.md`

See `template/core/documentation-workflow.md` for the full lifecycle that will be included in generated documentation.

## Commit Conventions

Use Conventional Commits format:
- `feat:` - New features
- `fix:` - Bug fixes
- `chore:` - Maintenance tasks
- `docs:` - Documentation updates
