# agent-docs

Ship ready-to-share AI agent documentation with a single command. agent-docs turns a simple config plus Markdown templates into a polished `docs/` folder for your team.

## Why agent-docs
- Batteries-included templates for core, specs, impl, tasks, and archive docs
- Placeholder-driven rendering (`[{section.key}]`) that keeps formatting intact
- Optional multi-agent prompts via `agent-config` for role-specific guidance
- Safe defaults (`docs/` output, `agent-docs.config.json` at repo root) with `--dry-run` for previews
- Bun + TypeScript CLI built for fast local runs and CI pipelines

## Quick start
```bash
bun install
bun run index.ts -- init           # or: agent-docs init
```

What happens:
1) agent-docs loads `agent-docs.config.json`
2) Fills placeholders in `template/`
3) Writes generated docs to `docs/` (or your `--out` path)

Bootstrap a config (scaffolds `agent-docs.config.json`):
```bash
agent-docs --gen-config           # or: bun run index.ts -- --gen-config
agent-docs --gen-config --force   # overwrite if a config already exists
```

## CLI
```bash
agent-docs init [options]
```
- `-c, --config <path>`: config file (default `agent-docs.config.json`)
- `-t, --template <path>`: template directory (default `template`)
- `-o, --out <path>`: output directory (default `docs`)
- `-d, --dry-run`: preview without writing files
- `-f, --force`: overwrite an existing output directory

Examples:
```bash
agent-docs init                          # generate with defaults
agent-docs init --dry-run                # see what would change
agent-docs init --config my-config.json  # custom config
agent-docs init --out site/docs --force  # overwrite and emit elsewhere
```

## Configuration
Create `agent-docs.config.json` in your repo root:
```json
{
  "project": {
    "name": {
      "url": "https://example.com",
      "verbose": "Example Project"
    },
    "version": "1.0.0",
    "description": {
      "summary": "One-liner here",
      "verbose": "A longer, human-friendly overview."
    },
    "agent-config": [
      { "name": "claude", "role": "Senior Software Engineer" },
      { "name": "codex", "role": "Documentation Writer" }
    ]
  }
}
```
- `agent-config` is optional. When present, agent-docs generates per-agent prompts and links them from `project.md`.
- Keep new template placeholders in the `[{section.key}]` format so rendering stays consistent.

## Templates
`template/` is your palette; keep filenames kebab-case.
- `core/`: stable docs
- `impl/`, `specs/`, `tasks/`: evolving docs for builds, specs, and task flows
- `archive/`: retired docs and `SUMMARY-{N}.md` index
- `AUDIT.md`: current audit snapshot

## Project layout
```text
index.ts                # CLI entrypoint
lib/                    # helpers + future CLI modules
template/               # authoring templates (static + evolving)
docs/                   # generated output (created on demand)
tests/                  # fast, colocated coverage
agent-docs.config.json  # user config (expected at repo root)
```

## Local development
- Install deps: `bun install`
- Run the CLI: `bun run index.ts -- init`
- (Add soon) Tests: `bun test`
- Keep imports explicit, TypeScript strict, and avoid default exports in shared utils.
