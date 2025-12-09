import { mkdir, writeFile, access } from 'fs/promises';
import { dirname, resolve } from 'path';
import { FileSystemError } from '../errors.ts';
import { logDryRun, logSuccess } from '../logging.ts';
import { normalizePathForDisplay } from '../utils/paths.ts';

/**
 * Check if output directory exists and has files
 */
export async function checkOutputExists(outputDir: string): Promise<boolean> {
  try {
    await access(resolve(outputDir));
    return true;
  } catch {
    return false;
  }
}

/**
 * Write content to a file, creating directories as needed
 * Supports dry-run mode
 */
export async function writeTemplate(
  outputPath: string,
  content: string,
  dryRun: boolean
): Promise<void> {
  const resolvedPath = resolve(outputPath);
  const dir = dirname(resolvedPath);
  const displayPath = normalizePathForDisplay(outputPath);

  if (dryRun) {
    logDryRun(`Would write: ${displayPath}`);
    return;
  }

  try {
    await mkdir(dir, { recursive: true });
    await writeFile(resolvedPath, content, 'utf-8');
    logSuccess(`Created: ${displayPath}`);
  } catch (error) {
    throw new FileSystemError(
      `Failed to write file ${displayPath}: ${(error as Error).message}`
    );
  }
}
