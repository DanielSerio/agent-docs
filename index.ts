#!/usr/bin/env node

import { Command } from 'commander';
import { init } from './lib/cli/init.ts';
import { logError } from './lib/logging.ts';
import { AgentDocsError } from './lib/errors.ts';
import { generateConfig } from './lib/config/generate.ts';

// Handle --gen-config before commander parsing to avoid needing a command
if (process.argv.includes('--gen-config')) {
  const hasForce = process.argv.includes('--force') || process.argv.includes('-f');
  try {
    generateConfig({ force: hasForce });
    process.exit(0);
  } catch (error) {
    logError((error as Error).message);
    process.exit(1);
  }
}

const program = new Command();

program
  .name('agent-docs')
  .description('CLI tool for generating AI agent documentation from templates')
  .version('1.0.0');

program
  .command('init')
  .description('Generate documentation from templates and configuration')
  .option('-c, --config <path>', 'Path to config file', 'agent-docs.config.json')
  .option('-t, --template <path>', 'Path to template directory', 'template')
  .option('-o, --out <path>', 'Output directory', 'docs')
  .option('-d, --dry-run', 'Show what would be done without writing files', false)
  .option('-f, --force', 'Overwrite existing output directory', false)
  .action(async (options) => {
    try {
      await init(options);
    } catch (error) {
      if (error instanceof AgentDocsError) {
        logError(error.message);
        process.exit(error.exitCode);
      }
      logError(`Unexpected error: ${(error as Error).message}`);
      process.exit(1);
    }
  });

program.parse();
