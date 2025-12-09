# MVP Plan: agent-docs CLI

1) Scope & success criteria
- Inputs: `agent-docs.config.json` at project root; templates under `template/`.
- Outputs: rendered docs into `docs/`, preserving template structure and placeholders replaced.
- UX: clear errors for missing config/templates/placeholders; `--dry-run` logs actions without writes.

2) Architecture & stubs
- Keep `index.ts` thin; route to `lib/cli` command handlers.
- Core modules: `lib/config` (Zod schema + loader), `lib/templates` (discover/replace/write), `lib/logging`, `lib/errors`, `lib/utils`.
- Stub files with TODOs for pipeline pieces and command wiring.

3) Core pipeline
- Load + validate config, resolve template files (fast-glob), apply placeholder replacements, ensure output dirs, write into `docs/`.
- Handle missing placeholders and missing files with readable errors; avoid writing binaries for now.

4) CLI commands + shell wrapper
- Implement `init`/`generate` commands (`bun run index.ts -- init`).
- Add `--config`, `--template`, `--out`, `--dry-run`, `--force` flags.
- Provide a small shell script (`agent-docs`) that invokes the CLI from repo root so it can be added to PATH for one-shot `agent-docs`.

5) Tests & lint
- `bun test` with fixtures under `tests/fixtures/` for: valid run, missing config, unknown placeholder, dry-run.
- Add ESLint/Prettier configs aligned with installed deps; keep tests fast and side-effect-light.

6) Dry run & docs
- Run against sample config/templates; confirm `docs/` output structure and logs.
- Update README/AGENTS with CLI usage, flags, and PATH wrapper notes.

## Task List (detailed)

- Define MVP acceptance criteria and CLI UX notes in `PLAN.md` (done).
- Create scaffolding files:
  - `lib/cli/init.ts` (command wiring), `lib/config/schema.ts`, `lib/config/loader.ts`, `lib/templates/{resolver,writer,pathing}.ts`, `lib/logging.ts`, `lib/errors.ts`, `lib/utils/{strings,paths}.ts`.
  - Update `index.ts` to parse args (commander) and delegate to `init`.
- Implement config layer:
  - Write Zod schema for `agent-docs.config.json`.
  - Add loader that reads root config path, validates, and surfaces typed errors.
- Implement template pipeline:
  - Discover template files (fast-glob), filter out non-markdown/binary as needed.
  - Placeholder replacement utility using `[{section.key}]` tokens; detect unknown/missing placeholders and fail with clear messages.
  - Writer that mirrors template structure into `docs/`, creating directories; support `--force` overwrite and `--dry-run`.
- Implement CLI commands:
  - `init`/`generate` command options: `--config`, `--template`, `--out`, `--dry-run`, `--force`.
  - Hook commands to pipeline; add logging for start/finish/errors; set exit codes via typed errors.
- Add shell wrapper:
  - Create `agent-docs` (sh script) that runs `bun run index.ts -- \"$@\"` from repo root; document adding it to PATH.
- Add lint/format config:
  - `.eslintrc` using `@typescript-eslint` + `eslint-config-standard`; `.prettierrc`.
  - `package.json` scripts: `lint`, `format`, `test` (placeholder), `agent-docs:init` if helpful.
- Add tests/fixtures:
  - Fixtures in `tests/fixtures/` for valid config/templates and failure cases (missing config, unknown placeholder, missing template dir).
  - Tests for config loader, placeholder replacement, path mapping, dry-run behavior, and CLI surface (argument parsing).
- Dry run and docs:
  - Execute CLI against sample fixture to ensure `docs/` content; verify overwrite/dry-run logging.
  - Update README/AGENTS with CLI usage, flags, shell wrapper instructions, and testing commands.

## Implementation Status

### ✅ Completed (2025-12-09)

**Core Implementation:**
- ✅ Scaffolding files created (errors, logging, cli, config, templates, utils)
- ✅ Config layer with Zod schema and loader (`lib/config/`)
- ✅ Template pipeline (discovery with fast-glob, placeholder replacement, writer)
- ✅ CLI command wiring with commander (`index.ts`, `lib/cli/init.ts`)
- ✅ Lint/format config (`.eslintrc.json`, `.prettierrc`)
- ✅ Tests with fixtures (`lib/utils/strings.test.ts`, `tests/fixtures/`)
- ✅ Dry run validation - tested and working

**Features Implemented:**
- ✅ `init` command with all planned flags (`--config`, `--template`, `--out`, `--dry-run`, `--force`)
- ✅ Placeholder replacement with max depth of 3 levels
- ✅ Hard failure on unknown placeholders
- ✅ Template discovery filters to `.md` files only
- ✅ `--force` flag silently overwrites existing output
- ✅ Without `--force`, fails if output directory exists
- ✅ Error handling with clear messages and proper exit codes
- ✅ Colored logging with chalk

**Testing:**
- ✅ 5 tests passing for placeholder replacement
- ✅ Manual validation of dry-run mode
- ✅ Manual validation of force flag behavior
- ✅ Configuration validation working correctly

### 🔄 Deferred (Not in MVP)

- Shell wrapper script (`agent-docs`) - can be added post-MVP
- Multi-agent support (`docs/[AGENT_NAME].md`) - template placeholders ready, needs additional logic
- Additional test coverage for config loader, template resolver, CLI parsing
- Package.json scripts for `lint`, `format` commands

### 📝 Notes

The MVP is **functionally complete** and ready for use. The CLI successfully:
1. Loads and validates configuration
2. Discovers markdown templates
3. Replaces placeholders with config values
4. Generates documentation preserving directory structure
5. Handles errors gracefully with clear messages
6. Supports dry-run and force modes

Command to run: `bun index.ts init [options]`
