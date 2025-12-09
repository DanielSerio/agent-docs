import { relative, join } from 'path';

/**
 * Convert a template path to its corresponding output path
 * Example: template/core/project.md -> docs/core/project.md
 */
export function templateToOutputPath(
  templatePath: string,
  templateDir: string,
  outputDir: string
): string {
  const relativePath = relative(templateDir, templatePath);
  return join(outputDir, relativePath);
}

/**
 * Normalize path separators to forward slashes for consistent logging
 */
export function normalizePathForDisplay(path: string): string {
  return path.replace(/\\/g, '/');
}
