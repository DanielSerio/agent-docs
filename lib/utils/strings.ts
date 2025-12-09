import { PlaceholderError } from '../errors.ts';
import type { Config } from '../config/schema.ts';

const PLACEHOLDER_REGEX = /\[{([a-zA-Z0-9._-]+)}\]/g;

/**
 * Get a nested value from an object using dot notation
 * Max depth: 3 levels (entity.property.subproperty)
 */
function getNestedValue(obj: unknown, path: string): string {
  const parts = path.split('.');

  if (parts.length > 3) {
    throw new PlaceholderError(
      `Placeholder path "${path}" exceeds maximum depth of 3 levels`
    );
  }

  let current: unknown = obj;
  for (const part of parts) {
    if (current === null || current === undefined) {
      throw new PlaceholderError(
        `Cannot access property "${part}" in path "${path}": value is null or undefined`
      );
    }
    if (typeof current !== 'object') {
      throw new PlaceholderError(
        `Cannot access property "${part}" in path "${path}": value is not an object`
      );
    }
    current = (current as Record<string, unknown>)[part];
  }

  if (typeof current !== 'string') {
    throw new PlaceholderError(
      `Placeholder "${path}" does not resolve to a string value`
    );
  }

  return current;
}

/**
 * Replace all placeholders in content with values from config
 * Placeholder format: [{section.key}]
 * Max depth: 3 levels
 */
export function replacePlaceholders(content: string, config: Config): string {
  const matches = Array.from(content.matchAll(PLACEHOLDER_REGEX));
  const uniquePlaceholders = new Set(matches.map(m => m[1]));

  let result = content;

  for (const placeholder of uniquePlaceholders) {
    try {
      const value = getNestedValue(config, placeholder);
      const pattern = new RegExp(`\\[{${placeholder.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}}\\]`, 'g');
      result = result.replace(pattern, value);
    } catch (error) {
      if (error instanceof PlaceholderError) {
        throw error;
      }
      throw new PlaceholderError(
        `Failed to replace placeholder "[{${placeholder}}]": ${(error as Error).message}`
      );
    }
  }

  return result;
}
