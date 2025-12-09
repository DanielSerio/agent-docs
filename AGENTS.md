# Repository Guidelines

## Project Structure & Module Organization
- `index.ts` is the CLI entry; place shared helpers in `lib/` (e.g., `lib/utils`), and keep command handlers in a future `lib/cli` namespace.
- Templates live in `template/`: `core/` (static), `impl/`, `specs/`, `tasks/`, `archive/`, and `AUDIT.md`. Keep filenames kebab-case and preserve placeholder tokens like `[{project.name.verbose}]`.
- User config is expected at `agent-docs.config.json` in the root; generate docs into `docs/` (create it when missing).

## Build, Test, and Development Commands
- `bun install` — install dependencies (`bun.lockb` is the source of truth).
- `bun run index.ts -- init` — run the CLI locally; extend flags here as you add features (e.g., `--config agent-docs.config.json`).
- `bun test` — run automated checks once added; keep tests fast and self-contained.

## Coding Style & Naming Conventions
- TypeScript + ESM with strict mode in `tsconfig.json`; keep imports explicit and avoid default exports in shared utilities.
- Use 2-space indentation, camelCase for variables/functions, PascalCase for types/classes, and kebab-case for filenames (including new templates).
- Keep CLI handlers small; isolate filesystem effects in narrow helpers to simplify tests.
- When adding placeholders, follow the existing `[{section.key}]` pattern.

## Testing Guidelines
- Place tests beside the code (`lib/foo.test.ts`) and use small config fixtures for CLI coverage.
- Cover error paths: missing config file, unknown placeholders, and absent template dirs should fail with clear messages.
- Ensure `bun test` passes before opening a PR; document any extra commands you introduce.

## Commit & Pull Request Guidelines
- Use Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`) to keep history legible.
- Each PR should include a short summary, the commands used to verify changes, and a link or snippet of generated docs when relevant.
- Scope PRs narrowly: template updates, CLI behavior, and config-schema changes land separately when possible.

## Security & Configuration Tips
- Do not commit real secrets in `agent-docs.config.json`; prefer redacted examples.
- Validate URLs and paths from config before use; create target directories explicitly and log what is written.
