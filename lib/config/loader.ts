import { readFile } from 'fs/promises';
import { resolve } from 'path';
import { configSchema, type Config } from './schema.ts';
import { ConfigError } from '../errors.ts';

export async function loadConfig(configPath: string): Promise<Config> {
  const resolvedPath = resolve(configPath);

  try {
    const content = await readFile(resolvedPath, 'utf-8');
    const json = JSON.parse(content);
    const result = configSchema.safeParse(json);

    if (!result.success) {
      const errors = result.error.errors.map(e => `  - ${e.path.join('.')}: ${e.message}`).join('\n');
      throw new ConfigError(
        `Invalid configuration file at ${resolvedPath}:\n${errors}`
      );
    }

    return result.data;
  } catch (error) {
    if (error instanceof ConfigError) {
      throw error;
    }

    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      throw new ConfigError(
        `Configuration file not found at ${resolvedPath}\n` +
        'Please create an agent-docs.config.json file in your project root.'
      );
    }

    if (error instanceof SyntaxError) {
      throw new ConfigError(
        `Invalid JSON in configuration file at ${resolvedPath}: ${error.message}`
      );
    }

    throw new ConfigError(
      `Failed to load configuration from ${resolvedPath}: ${(error as Error).message}`
    );
  }
}
