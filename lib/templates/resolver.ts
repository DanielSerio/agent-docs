import fg from 'fast-glob';
import { resolve } from 'path';
import { TemplateError } from '../errors.ts';

/**
 * Discover all markdown template files
 * Only processes .md files using pattern: template/**\/*.md
 */
export async function discoverTemplates(templateDir: string): Promise<string[]> {
  const resolvedDir = resolve(templateDir);
  // Normalize path for fast-glob (always use forward slashes)
  const normalizedDir = resolvedDir.replace(/\\/g, '/');
  const pattern = `${normalizedDir}/**/*.md`;

  try {
    const files = await fg(pattern, {
      onlyFiles: true,
      absolute: true,
      dot: false
    });

    if (files.length === 0) {
      throw new TemplateError(
        `No template files found in ${resolvedDir}\n` +
        'Please ensure your template directory contains .md files.'
      );
    }

    return files;
  } catch (error) {
    if (error instanceof TemplateError) {
      throw error;
    }
    throw new TemplateError(
      `Failed to discover templates in ${resolvedDir}: ${(error as Error).message}`
    );
  }
}
