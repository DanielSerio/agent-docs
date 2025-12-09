import { writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Config } from './schema.ts';

const templateConfig: Config = {
  project: {
    name: {
      url: 'project-name',
      verbose: 'Project Name'
    },
    version: '1.0.0',
    description: {
      summary: 'A brief one-line description of your project',
      verbose: 'A detailed description of your project, its purpose, and key features'
    },
    'agent-config': [
      {
        name: 'claude',
        role: 'Primary development assistant'
      }
    ]
  }
};

export interface GenerateConfigOptions {
  path?: string;
  force?: boolean;
}

export function generateConfig(options: GenerateConfigOptions = {}): void {
  const configPath = resolve(options.path || 'agent-docs.config.json');

  if (existsSync(configPath) && !options.force) {
    throw new Error(
      `Config file already exists at ${configPath}. Use --force to overwrite.`
    );
  }

  const content = JSON.stringify(templateConfig, null, 2);
  writeFileSync(configPath, content, 'utf-8');

  console.log(`✓ Generated template config at ${configPath}`);
  console.log('\nNext steps:');
  console.log('  1. Edit the config file with your project details');
  console.log('  2. Run "agent-docs init" to generate documentation');
}
