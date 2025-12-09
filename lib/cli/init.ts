import { readFile } from 'fs/promises';
import { loadConfig } from '../config/loader.ts';
import { discoverTemplates } from '../templates/resolver.ts';
import { checkOutputExists, writeTemplate } from '../templates/writer.ts';
import { templateToOutputPath } from '../templates/pathing.ts';
import { replacePlaceholders } from '../utils/strings.ts';
import { logInfo, logSuccess, logError } from '../logging.ts';
import { FileSystemError } from '../errors.ts';

export interface InitOptions {
  config: string;
  template: string;
  out: string;
  dryRun: boolean;
  force: boolean;
}

export async function init(options: InitOptions): Promise<void> {
  logInfo(`Loading configuration from ${options.config}...`);
  const config = await loadConfig(options.config);

  logInfo(`Discovering templates in ${options.template}...`);
  const templates = await discoverTemplates(options.template);
  logSuccess(`Found ${templates.length} template files`);

  // Check if output directory exists
  const outputExists = await checkOutputExists(options.out);
  if (outputExists && !options.force && !options.dryRun) {
    throw new FileSystemError(
      `Output directory already exists at ${options.out}\n` +
      'Use --force to overwrite or --out to specify a different directory'
    );
  }

  logInfo('Processing templates...');

  for (const templatePath of templates) {
    const content = await readFile(templatePath, 'utf-8');
    const processed = replacePlaceholders(content, config);
    const outputPath = templateToOutputPath(templatePath, options.template, options.out);
    await writeTemplate(outputPath, processed, options.dryRun);
  }

  if (options.dryRun) {
    logInfo('Dry run complete - no files were written');
  } else {
    logSuccess(`Documentation generated successfully in ${options.out}/`);
  }
}
